import { describe, expect, it } from "vitest";
import type { NextRequest } from "next/server";
import { escapeHtml, sanitizeEmailHeader } from "@/lib/email";
import { enquirySubmissionSchema } from "@/lib/validation/enquiries";
import {
  CONTENT_CREATE_SCHEMAS,
  CONTENT_PATCH_SCHEMAS,
  safeExternalHref,
  safeInternalHref,
} from "@/lib/validation/admin";
import { verifySameOriginRequest } from "@/lib/supabase/require-staff";
import { getClientIp } from "@/lib/security/rate-limit";
import { SEED_VISA_COUNTRIES } from "@/data/visa-countries";

function mockRequest(method: string, headers: Record<string, string>): NextRequest {
  const h = new Headers(headers);
  return { method, headers: h } as unknown as NextRequest;
}

describe("Security Hardening Controls (OWASP ASVS 4.0.3)", () => {
  it("SCR-001: escapes HTML injection and strips CR/LF from email subjects", () => {
    const raw = `<a href="https://evil.test">Pay now</a> & 'script'`;
    const escaped = escapeHtml(raw);
    expect(escaped).not.toContain("<a");
    expect(escaped).toContain("&lt;a href=&quot;https://evil.test&quot;&gt;");
    expect(escaped).toContain("&#39;script&#39;");

    const header = sanitizeEmailHeader("Normal Name\r\nBcc: victim@example.com");
    expect(header).not.toMatch(/[\r\n]/);
  });

  it("SCR-002: caps enquiry details size/keys and rejects protocol-relative source_page", () => {
    const oversized = { payload: "x".repeat(9000) };
    const resSize = enquirySubmissionSchema.safeParse({
      enquiry_type: "general",
      full_name: "Test User",
      email: "user@example.com",
      phone: "+94 77 123 4567",
      details: oversized,
    });
    expect(resSize.success).toBe(false);

    const resProto = enquirySubmissionSchema.safeParse({
      enquiry_type: "general",
      full_name: "Test User",
      email: "user@example.com",
      phone: "+94 77 123 4567",
      source_page: "//evil.example/phish",
    });
    expect(resProto.success).toBe(false);
  });

  it("SCR-003: extracts trusted edge IP headers and ignores spoofed leftmost x-forwarded-for", () => {
    const nfReq = mockRequest("POST", {
      "x-nf-client-connection-ip": "203.0.113.42",
      "x-forwarded-for": "1.1.1.1, 203.0.113.42",
    });
    expect(getClientIp(nfReq)).toBe("203.0.113.42");

    const xffReq = mockRequest("POST", {
      "x-forwarded-for": "198.51.100.1, 203.0.113.99",
    });
    expect(getClientIp(xffReq)).toBe("203.0.113.99");
  });

  it("SCR-004: rejects unsafe URL schemes and strips mass-assigned columns", () => {
    const badVisa = CONTENT_CREATE_SCHEMAS.visa_countries.safeParse({
      slug: "test-country",
      country_name: "Testland",
      region: "Asia",
      flag_code: "TL",
      official_website_url: "javascript:alert(1)",
    });
    expect(badVisa.success).toBe(false);

    const badFeatured = CONTENT_CREATE_SCHEMAS.featured_destinations.safeParse({
      slug: "bad-dest",
      name: "Bad",
      region: "Test",
      href: "javascript:alert(1)",
    });
    expect(badFeatured.success).toBe(false);

    // Strip unknown mass-assigned keys on PATCH
    const patched = CONTENT_PATCH_SCHEMAS.featured_destinations.parse({
      is_published: false,
      id: 999,
      created_at: "1999-01-01",
    } as Record<string, unknown>);
    expect(patched).toEqual({ is_published: false });

    expect(safeExternalHref("javascript:alert(1)", "/visa-services")).toBe(
      "/visa-services"
    );
    expect(safeExternalHref("https://example.gov/visa")).toBe(
      "https://example.gov/visa"
    );
    expect(safeInternalHref("//evil.example/phish", "/")).toBe("/");
    expect(safeInternalHref("/sri-lanka-tours")).toBe("/sri-lanka-tours");
  });

  it("SCR-011: verifies same-origin headers on state-changing admin requests", () => {
    expect(
      verifySameOriginRequest(
        mockRequest("GET", {
          host: "huecrafttravels.com",
          "sec-fetch-site": "cross-site",
        })
      )
    ).toBe(true);

    expect(
      verifySameOriginRequest(
        mockRequest("POST", {
          host: "huecrafttravels.com",
          origin: "https://evil.example",
          "sec-fetch-site": "cross-site",
        })
      )
    ).toBe(false);

    expect(
      verifySameOriginRequest(
        mockRequest("POST", {
          host: "huecrafttravels.com",
          origin: "https://huecrafttravels.com",
          "sec-fetch-site": "same-origin",
        })
      )
    ).toBe(true);
  });

  it("SCR-012: enforces HTTPS on all seeded official visa links", () => {
    for (const country of SEED_VISA_COUNTRIES) {
      expect(country.official_website_url.startsWith("https://")).toBe(true);
    }
  });
});
