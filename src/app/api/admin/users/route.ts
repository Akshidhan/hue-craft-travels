import { NextResponse, type NextRequest } from "next/server";
import type { AdminUserAttributes, User } from "@supabase/supabase-js";
import {
  createAdminClient,
  isSupabaseAdminConfigured,
} from "@/lib/supabase/admin";
import { ADMIN_ONLY_ROLES, requireStaff } from "@/lib/supabase/require-staff";
import {
  adminUserCreateSchema,
  adminUserPatchSchema,
  USER_ROLES,
  uuidSchema,
} from "@/lib/validation/admin";
import type { AdminUserRecord, UserRole } from "@/types/domain";

const VALID_ROLE_SET = new Set<string>(USER_ROLES);

interface ProfileRow {
  id: string;
  email: string;
  full_name: string;
  role: string;
}

function normalizeRole(role: string | null | undefined): UserRole {
  return role && VALID_ROLE_SET.has(role) ? (role as UserRole) : "customer";
}

function isUserSuspended(bannedUntil?: string | null): boolean {
  if (!bannedUntil) return false;
  const ts = Date.parse(bannedUntil);
  return Number.isFinite(ts) && ts > Date.now();
}

function formatAdminUser(
  authUser: User,
  profile: ProfileRow | undefined,
  currentUserId: string
): AdminUserRecord {
  const metadataName =
    typeof authUser.user_metadata?.full_name === "string"
      ? authUser.user_metadata.full_name
      : "";
  const emailConfirmedAt = authUser.email_confirmed_at ?? null;
  const bannedUntil = authUser.banned_until ?? null;

  return {
    id: authUser.id,
    email: authUser.email || profile?.email || "",
    full_name: profile?.full_name || metadataName || "",
    role: normalizeRole(profile?.role),
    email_verified: Boolean(emailConfirmedAt),
    email_confirmed_at: emailConfirmedAt,
    last_sign_in_at: authUser.last_sign_in_at ?? null,
    is_suspended: isUserSuspended(bannedUntil),
    banned_until: bannedUntil,
    created_at: authUser.created_at,
    is_current_user: authUser.id === currentUserId,
  };
}

function missingAdminKeyResponse() {
  return NextResponse.json(
    {
      error:
        "Server user-management key (SUPABASE_SECRET_KEY) is not configured.",
    },
    { status: 503 }
  );
}

export async function GET(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: ADMIN_ONLY_ROLES });
  if (!auth.ok) return auth.response;
  if (!isSupabaseAdminConfigured()) return missingAdminKeyResponse();

  const adminClient = createAdminClient();
  const authUsers: User[] = [];

  for (let page = 1; page <= 5; page += 1) {
    const { data, error } = await adminClient.auth.admin.listUsers({
      page,
      perPage: 200,
    });
    if (error) {
      console.error("[GET /api/admin/users] listUsers failed:", error.message);
      return NextResponse.json(
        { error: "Unable to load user accounts." },
        { status: 500 }
      );
    }
    const batch = data?.users ?? [];
    authUsers.push(...batch);
    if (batch.length < 200) break;
  }

  const { data: profiles, error: profilesError } = await adminClient
    .from("profiles")
    .select("id, email, full_name, role");

  if (profilesError) {
    console.error("[GET /api/admin/users] profiles failed:", profilesError.code);
    return NextResponse.json(
      { error: "Unable to load user profiles." },
      { status: 500 }
    );
  }

  const profileMap = new Map<string, ProfileRow>();
  for (const row of (profiles ?? []) as ProfileRow[]) {
    profileMap.set(row.id, row);
  }

  let users = authUsers
    .map((u) => formatAdminUser(u, profileMap.get(u.id), auth.user.id))
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));

  const search = request.nextUrl.searchParams.get("search")?.trim().toLowerCase();
  const roleFilter = request.nextUrl.searchParams.get("role")?.trim();
  const verifiedFilter = request.nextUrl.searchParams.get("verified")?.trim();

  if (search) {
    users = users.filter(
      (u) =>
        u.email.toLowerCase().includes(search) ||
        u.full_name.toLowerCase().includes(search)
    );
  }
  if (roleFilter && roleFilter !== "all" && VALID_ROLE_SET.has(roleFilter)) {
    users = users.filter((u) => u.role === roleFilter);
  }
  if (verifiedFilter === "verified") {
    users = users.filter((u) => u.email_verified);
  } else if (verifiedFilter === "unverified") {
    users = users.filter((u) => !u.email_verified);
  }

  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: ADMIN_ONLY_ROLES });
  if (!auth.ok) return auth.response;
  if (!isSupabaseAdminConfigured()) return missingAdminKeyResponse();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adminUserCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid user details." },
      { status: 400 }
    );
  }

  const { email, full_name, password, role, email_confirm } = parsed.data;
  const normalizedEmail = email.toLowerCase();
  const adminClient = createAdminClient();

  const { data: createdData, error: createError } =
    await adminClient.auth.admin.createUser({
      email: normalizedEmail,
      password,
      email_confirm,
      user_metadata: { full_name },
    });

  if (createError || !createdData.user) {
    const code = createError?.code;
    const msg = createError?.message?.toLowerCase() || "";
    if (
      code === "email_exists" ||
      msg.includes("already been registered") ||
      msg.includes("already exists")
    ) {
      return NextResponse.json(
        { error: "An account with this email address already exists." },
        { status: 409 }
      );
    }
    console.error("[POST /api/admin/users] createUser failed:", code || msg);
    return NextResponse.json(
      { error: "Unable to create user account." },
      { status: 400 }
    );
  }

  const createdUser = createdData.user;

  const { data: profileData, error: profileError } = await adminClient
    .from("profiles")
    .upsert(
      {
        id: createdUser.id,
        email: createdUser.email || normalizedEmail,
        full_name,
        role,
      },
      { onConflict: "id" }
    )
    .select("id, email, full_name, role")
    .single();

  if (profileError) {
    // Roll back orphan auth user if profile assignment fails
    await adminClient.auth.admin.deleteUser(createdUser.id);
    console.error(
      "[POST /api/admin/users] profile upsert failed:",
      profileError.code
    );
    return NextResponse.json(
      { error: "Unable to assign user role profile." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    formatAdminUser(createdUser, profileData as ProfileRow, auth.user.id),
    { status: 201 }
  );
}

export async function PATCH(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: ADMIN_ONLY_ROLES });
  if (!auth.ok) return auth.response;
  if (!isSupabaseAdminConfigured()) return missingAdminKeyResponse();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adminUserPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid user update." },
      { status: 400 }
    );
  }

  const { id, full_name, role, email_confirm, password, is_suspended } =
    parsed.data;

  if (
    full_name === undefined &&
    role === undefined &&
    email_confirm === undefined &&
    password === undefined &&
    is_suspended === undefined
  ) {
    return NextResponse.json(
      { error: "No update fields provided." },
      { status: 400 }
    );
  }

  // Prevent accidental self-lockout
  if (id === auth.user.id) {
    if (role !== undefined && role !== "admin") {
      return NextResponse.json(
        { error: "You cannot remove your own Administrator role." },
        { status: 400 }
      );
    }
    if (is_suspended === true) {
      return NextResponse.json(
        { error: "You cannot suspend your own active account." },
        { status: 400 }
      );
    }
    if (email_confirm === false) {
      return NextResponse.json(
        { error: "You cannot unverify your own email address." },
        { status: 400 }
      );
    }
  }

  const adminClient = createAdminClient();
  const { data: existingRes, error: existingErr } =
    await adminClient.auth.admin.getUserById(id);

  if (existingErr || !existingRes.user) {
    return NextResponse.json(
      { error: "User account not found." },
      { status: 404 }
    );
  }

  let updatedAuthUser = existingRes.user;
  const authPatch: AdminUserAttributes = {};

  if (email_confirm !== undefined) {
    authPatch.email_confirm = email_confirm;
  }
  if (password !== undefined) {
    authPatch.password = password;
  }
  if (is_suspended !== undefined) {
    authPatch.ban_duration = is_suspended ? "876000h" : "none";
  }
  if (full_name !== undefined) {
    authPatch.user_metadata = {
      ...(existingRes.user.user_metadata ?? {}),
      full_name,
    };
  }

  if (Object.keys(authPatch).length > 0) {
    const { data: updatedRes, error: updateErr } =
      await adminClient.auth.admin.updateUserById(id, authPatch);
    if (updateErr || !updatedRes.user) {
      console.error(
        "[PATCH /api/admin/users] updateUserById failed:",
        updateErr?.code || updateErr?.message
      );
      return NextResponse.json(
        { error: "Unable to update authentication details." },
        { status: 400 }
      );
    }
    updatedAuthUser = updatedRes.user;
  }

  const { data: existingProfile } = await adminClient
    .from("profiles")
    .select("id, email, full_name, role")
    .eq("id", id)
    .maybeSingle();

  let finalProfile = existingProfile as ProfileRow | null;

  if (role !== undefined || full_name !== undefined || !existingProfile) {
    const nextProfile = {
      id,
      email: updatedAuthUser.email || existingProfile?.email || "",
      full_name:
        full_name !== undefined
          ? full_name
          : existingProfile?.full_name ||
            (typeof updatedAuthUser.user_metadata?.full_name === "string"
              ? updatedAuthUser.user_metadata.full_name
              : ""),
      role: role !== undefined ? role : normalizeRole(existingProfile?.role),
    };

    const { data: upsertedProfile, error: profileErr } = await adminClient
      .from("profiles")
      .upsert(nextProfile, { onConflict: "id" })
      .select("id, email, full_name, role")
      .single();

    if (profileErr) {
      console.error(
        "[PATCH /api/admin/users] profile upsert failed:",
        profileErr.code
      );
      return NextResponse.json(
        { error: "Unable to update user profile." },
        { status: 500 }
      );
    }
    finalProfile = upsertedProfile as ProfileRow;
  }

  return NextResponse.json(
    formatAdminUser(updatedAuthUser, finalProfile ?? undefined, auth.user.id)
  );
}

export async function DELETE(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: ADMIN_ONLY_ROLES });
  if (!auth.ok) return auth.response;
  if (!isSupabaseAdminConfigured()) return missingAdminKeyResponse();

  const idParsed = uuidSchema.safeParse(request.nextUrl.searchParams.get("id"));
  if (!idParsed.success) {
    return NextResponse.json({ error: "Invalid user ID." }, { status: 400 });
  }

  if (idParsed.data === auth.user.id) {
    return NextResponse.json(
      { error: "You cannot delete your own active Administrator account." },
      { status: 400 }
    );
  }

  const adminClient = createAdminClient();
  const { error } = await adminClient.auth.admin.deleteUser(idParsed.data);

  if (error) {
    console.error("[DELETE /api/admin/users] deleteUser failed:", error.code);
    return NextResponse.json(
      { error: "Unable to delete user account." },
      { status: 400 }
    );
  }

  return NextResponse.json({ ok: true });
}
