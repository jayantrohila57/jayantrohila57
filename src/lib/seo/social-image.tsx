import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { publicIdentity } from "@/data/registry/identity";
import { heroSupportingLine } from "@/data/registry/site";

export const socialCardDimensions = { width: 1200, height: 630 } as const;

export function createSocialImage({
  title,
  description,
  eyebrow,
}: {
  title: string;
  description: string;
  eyebrow: string;
}) {
  const avatar = `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "public/identity/github-avatar.jpg")).toString("base64")}`;
  const size = title.length > 95 ? 46 : title.length > 60 ? 54 : 68;
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        position: "relative",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 62,
        background: "#101113",
        color: "#f5f5f5",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 24 }}
      >
        {/* Local public avatar; no network dependency at image generation. */}
        {/* biome-ignore lint/performance/noImgElement: next/image is not supported by ImageResponse. */}
        <img
          src={avatar}
          width={56}
          height={56}
          alt=""
          style={{ borderRadius: 28 }}
        />
        <span>{publicIdentity.name}</span>
        <span style={{ color: "#8b8b8b", marginLeft: "auto", fontSize: 20 }}>
          jayantrohila.com
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          gap: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 19,
            color: "#aaaaaa",
            letterSpacing: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 9,
              height: 9,
              borderRadius: 5,
              background: "#f5f5f5",
            }}
          />
          {eyebrow.toUpperCase()}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: size,
            lineHeight: 1.07,
            letterSpacing: -2,
            fontWeight: 700,
            maxWidth: 1030,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            lineHeight: 1.35,
            color: "#b9b9b9",
            maxWidth: 1010,
          }}
        >
          {description}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: 20,
          borderTop: "1px solid #3a3a3a",
          fontSize: 20,
          color: "#a3a3a3",
        }}
      >
        <span>Product engineering · React · Next.js · AI</span>
        <span>Noida, India</span>
      </div>
    </div>,
    socialCardDimensions,
  );
}

export function createHomeSocialImage() {
  return createSocialImage({
    title: publicIdentity.name,
    description: heroSupportingLine,
    eyebrow: publicIdentity.role,
  });
}
