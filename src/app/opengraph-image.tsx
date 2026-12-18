import { ImageResponse } from "next/og";

export const alt = "EazyWed — bespoke matchmaking in Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #f4f3ef 0%, #e6e3dd 100%)",
          color: "#1a1918",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40 }}>
          Eazy<span style={{ color: "#5d5a55", fontStyle: "italic" }}>Wed</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -2 }}>Not just a match,</div>
          <div style={{ fontSize: 96, lineHeight: 1.05, letterSpacing: -2, fontStyle: "italic", color: "#5d5a55" }}>
            the right one.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#5d5a55" }}>
          Founder-led matchmaking in Mumbai · since 2015
        </div>
      </div>
    ),
    size,
  );
}
