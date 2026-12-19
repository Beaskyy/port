import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.title}`;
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
          backgroundColor: "#080909",
          color: "#F2F0E8",
          padding: "64px 72px",
          border: "1px solid rgba(242, 240, 232, 0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(242, 240, 232, 0.12)",
            paddingBottom: "24px",
          }}
        >
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            {profile.wordmark}
          </span>
          <span
            style={{
              fontSize: 18,
              color: "#C8FF3D",
              letterSpacing: "0.14em",
            }}
          >
            SENIOR FRONTEND ENGINEER · 6+ YEARS
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            marginTop: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Engineering digital experiences
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              gap: "16px",
            }}
          >
            <span>that make</span>
            <span style={{ color: "#C8FF3D" }}>complex things</span>
            <span>feel simple.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(242, 240, 232, 0.12)",
            paddingTop: "24px",
            fontSize: 18,
            color: "#9CA098",
          }}
        >
          <span>React · Next.js · TypeScript · Design Systems</span>
          <span>{profile.location}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
