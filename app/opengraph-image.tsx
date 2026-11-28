import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The card that shows up when anhpls.com is shared (LinkedIn, Slack, iMessage, X).
// Edit the text below and it updates on the next deploy.
const NAME_FIRST = "Anh";
const NAME_LAST = "Huynh";
const ROLE = "Software Engineer";
const SUMMARY =
  "Backend systems, data pipelines and shipped products that hold up with real users.";
const TAGS = ["Swift", "TypeScript", "Python", "PostgreSQL"];

export const alt = "Anh Huynh, Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const root = process.cwd();
  const [medium, bold, extraBold, portrait] = await Promise.all([
    readFile(join(root, "app/fonts/Inter-Medium.woff")),
    readFile(join(root, "app/fonts/Inter-Bold.woff")),
    readFile(join(root, "app/fonts/Inter-ExtraBold.woff")),
    readFile(join(root, "public/images/og-portrait.jpg")),
  ]);
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FAFAFA",
          padding: "64px 64px 64px 80px",
          gap: 56,
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 20,
              fontWeight: 700,
              color: "#57534E",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#EA580C",
              }}
            />
            anhpls.com
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                display: "flex",
                fontSize: 104,
                fontWeight: 800,
                letterSpacing: -4,
                lineHeight: 1,
                color: "#1C1917",
              }}
            >
              <span>{NAME_FIRST}&nbsp;</span>
              <span
                style={{
                  backgroundImage: "linear-gradient(to bottom left, #F97316, #F43F5E)",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {NAME_LAST}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: -0.8,
                color: "#292524",
              }}
            >
              {ROLE}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 24,
                fontWeight: 500,
                lineHeight: 1.45,
                color: "#57534E",
                maxWidth: 560,
              }}
            >
              {SUMMARY}
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            {TAGS.map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#44403C",
                  background: "#FFFFFF",
                  border: "1px solid #E7E5E4",
                  borderRadius: 999,
                  padding: "9px 18px",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            width: 400,
            display: "flex",
            borderRadius: 28,
            overflow: "hidden",
            border: "1px solid #E7E5E4",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitSrc}
            alt=""
            width={400}
            height={502}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: medium, weight: 500, style: "normal" },
        { name: "Inter", data: bold, weight: 700, style: "normal" },
        { name: "Inter", data: extraBold, weight: 800, style: "normal" },
      ],
    }
  );
}
