import { ImageResponse } from "next/og";
import { siteConfig } from "@/i18n/en";

export const alt =
  "Hue Craft Travels & Tourism — Sri Lanka Inbound, International Tours, 22-Country Visa Desk & Private Fleet";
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
          background:
            "linear-gradient(135deg, #082B21 0%, #0B3B2E 58%, #125442 100%)",
          color: "#FAF7F2",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "1.5px solid rgba(198, 151, 63, 0.45)",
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
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "9999px",
                border: "2px solid #C6973F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: 700,
                color: "#E0B764",
              }}
            >
              HC
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  color: "#FAF7F2",
                }}
              >
                {siteConfig.brandName}
              </span>
              <span
                style={{
                  fontSize: "13px",
                  fontFamily: "sans-serif",
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  color: "#E0B764",
                }}
              >
                COLOMBO · SRI LANKA
              </span>
            </div>
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: "9999px",
              background: "rgba(198, 151, 63, 0.16)",
              border: "1px solid rgba(224, 183, 100, 0.55)",
              fontSize: "15px",
              fontFamily: "sans-serif",
              fontWeight: 600,
              color: "#E0B764",
            }}
          >
            22-Country Visa Desk &amp; Bespoke Tours
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: "66px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              color: "#FAF7F2",
            }}
          >
            Discover More. Travel Better.
          </div>
          <div
            style={{
              fontSize: "34px",
              fontStyle: "italic",
              color: "#E0B764",
            }}
          >
            Experience Differently.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            flexWrap: "wrap",
            fontFamily: "sans-serif",
            fontSize: "17px",
            color: "rgba(250, 247, 242, 0.9)",
          }}
        >
          {[
            "Sri Lanka Inbound",
            "International Holidays",
            "Domestic Tours (LKR)",
            "Visa Assistance",
            "Flights & Private Fleet",
          ].map((pill) => (
            <div
              key={pill}
              style={{
                padding: "10px 18px",
                borderRadius: "9999px",
                background: "rgba(250, 247, 242, 0.08)",
                border: "1px solid rgba(250, 247, 242, 0.2)",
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
