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
          background: "linear-gradient(135deg, #faf8f3 0%, #e6f3ef 100%)",
          color: "#153b3b",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40 }}>
          Eazy<span style={{ color: "#006d6f" }}>Wed</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -3 }}>Not just a match,</div>
          <div style={{ fontSize: 96, lineHeight: 1.05, letterSpacing: -3, color: "#006d6f" }}>
            the right one.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#475569" }}>
          Founder-led matchmaking in Mumbai · since 2015
        </div>
      </div>
    ),
    size,
  );
}
