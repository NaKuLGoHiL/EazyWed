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
          background: "linear-gradient(135deg, #f6efe6 0%, #eadfcf 100%)",
          color: "#2b1d14",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40 }}>
          Eazy<span style={{ color: "#a9743a", fontStyle: "italic" }}>Wed</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -2 }}>Not just a match,</div>
          <div style={{ fontSize: 96, lineHeight: 1.05, letterSpacing: -2, fontStyle: "italic", color: "#a9743a" }}>
            the right one.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#6b5646" }}>
          Founder-led matchmaking in Mumbai · since 2015
        </div>
      </div>
    ),
    size,
  );
}
