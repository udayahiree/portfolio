import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Uday Ahire — Design Engineer & Frontend Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const avatarBuffer = await readFile(
    join(process.cwd(), "public/profile.png")
  );
  const avatarSrc = `data:image/png;base64,${avatarBuffer.toString("base64")}`;

  const stack = [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Design Systems",
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(56, 189, 248, 0.16), transparent 45%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.12), transparent 45%)",
          color: "#fafafa",
          position: "relative",
        }}
      >
        {/* Subtle outer frame */}
        <div
          style={{
            position: "absolute",
            inset: "20px",
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
          }}
        />

        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "22px",
              color: "#a1a1aa",
              letterSpacing: "-0.01em",
            }}
          >
            <span>@udayahiree</span>
            <span style={{ color: "#38bdf8" }}>•</span>
            <span>Pune, India</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "999px",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.28)",
              fontSize: "18px",
              color: "#6ee7b7",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#10b981",
                display: "flex",
              }}
            />
            <span>Available for Q3/Q4 projects</span>
          </div>
        </div>

        {/* Center identity block */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "36px",
          }}
        >
          <img
            src={avatarSrc}
            alt="Uday Ahire"
            width={148}
            height={148}
            style={{
              borderRadius: "28px",
              border: "2px solid rgba(255, 255, 255, 0.14)",
              objectFit: "cover",
            }}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              maxWidth: "820px",
            }}
          >
            <div
              style={{
                fontSize: "64px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                color: "#ffffff",
                display: "flex",
              }}
            >
              Uday Ahire
            </div>
            <div
              style={{
                fontSize: "30px",
                fontWeight: 500,
                color: "#38bdf8",
                letterSpacing: "-0.01em",
                display: "flex",
              }}
            >
              Design Engineer & Frontend Developer
            </div>
            <div
              style={{
                fontSize: "22px",
                color: "#a1a1aa",
                lineHeight: 1.4,
                display: "flex",
              }}
            >
              Building fast, accessible web applications with polished
              micro-interactions and UI design systems.
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "10px" }}>
            {stack.map((item) => (
              <div
                key={item}
                style={{
                  padding: "8px 16px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  fontSize: "18px",
                  color: "#e4e4e7",
                  display: "flex",
                }}
              >
                {item}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: "20px",
              color: "#71717a",
              display: "flex",
            }}
          >
            udayahire.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
