import { ImageResponse } from "next/og";
import { siteConfig } from "@/i18n/en";

export const alt =
  "elsewhere Travels & Tours — Private tours across Sri Lanka, trips abroad, 22-country visa help & private vehicles";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0B3B2E",
          color: "#F7F5E9",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "1.5px solid rgba(227, 184, 92, 0.38)",
            borderRadius: "28px",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "9999px",
                border: "2px solid #E3B85C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontStyle: "italic",
                color: "#E3B85C",
              }}
            >
              e
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "28px",
                  letterSpacing: "-0.01em",
                  color: "#F7F5E9",
                }}
              >
                {siteConfig.brandName}
              </span>
              <span
                style={{
                  fontSize: "14px",
                  fontFamily: "sans-serif",
                  color: "#E3B85C",
                }}
              >
                Colombo · Sri Lanka
              </span>
            </div>
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "9999px",
              background: "rgba(227, 184, 92, 0.14)",
              border: "1px solid rgba(227, 184, 92, 0.45)",
              fontSize: "15px",
              fontFamily: "sans-serif",
              fontWeight: 600,
              color: "#E3B85C",
            }}
          >
            Sri Lanka &amp; Worldwide Travel Desk
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "18px",
              fontSize: "84px",
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              color: "#F7F5E9",
            }}
          >
            <span>There&apos;s more</span>
            <span style={{ fontStyle: "italic", color: "#E3B85C" }}>
              out there.
            </span>
          </div>
          <div
            style={{
              fontSize: "24px",
              fontFamily: "sans-serif",
              color: "rgba(247, 245, 233, 0.88)",
            }}
          >
            Private tours across Sri Lanka, and holidays around the world.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            flexWrap: "wrap",
            fontFamily: "sans-serif",
            fontSize: "16px",
            color: "#F7F5E9",
          }}
        >
          {[
            "Sri Lanka tours",
            "Trips abroad",
            "Visa help for 22 countries",
            "Flights and cars",
            "Local experiences",
          ].map((pill) => (
            <div
              key={pill}
              style={{
                padding: "10px 20px",
                borderRadius: "9999px",
                background: "rgba(247, 245, 233, 0.08)",
                border: "1px solid rgba(247, 245, 233, 0.22)",
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
