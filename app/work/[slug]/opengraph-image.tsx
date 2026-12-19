import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { getProjectBySlug, projects } from "@/data/projects";

export const alt = "Project Case Study — Afeez Akintobi";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project ? project.title : "Case Study";
  const category = project ? project.category : profile.title;
  const index = project ? project.index : "00";
  const kind = project ? project.kind : "Selected Work";
  const summary = project
    ? project.shortDescription
    : profile.hero.supportingCopy;
  const stack = project ? project.techStack.slice(0, 4).join(" · ") : "";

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
          padding: "60px 72px",
          border: "1px solid rgba(242, 240, 232, 0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(242, 240, 232, 0.12)",
            paddingBottom: "22px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              {profile.wordmark}
            </span>
            <span style={{ fontSize: 18, color: "#9CA098" }}>
              / CASE STUDY [{index}]
            </span>
          </div>

          <span
            style={{
              fontSize: 16,
              color: "#C8FF3D",
              letterSpacing: "0.14em",
              border: "1px solid rgba(200, 255, 61, 0.45)",
              padding: "6px 14px",
            }}
          >
            {kind.toUpperCase()}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <span
            style={{
              fontSize: 18,
              color: "#C8FF3D",
              letterSpacing: "0.14em",
            }}
          >
            {category.toUpperCase()}
          </span>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.38,
              color: "#9CA098",
              maxWidth: "960px",
            }}
          >
            {summary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(242, 240, 232, 0.12)",
            paddingTop: "22px",
            fontSize: 18,
            color: "#9CA098",
          }}
        >
          <span>{stack}</span>
          <span>{profile.name}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
