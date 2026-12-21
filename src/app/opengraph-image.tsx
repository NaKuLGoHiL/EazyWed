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
          background: "linear-gradient(135deg, #fbf6f1 0%, #f6e8e3 100%)",
          color: "#2b1519",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40 }}>
          Eazy<span style={{ color: "#7a2533" }}>Wed</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -3 }}>Not just a match,</div>
          <div style={{ fontSize: 96, lineHeight: 1.05, letterSpacing: -3, color: "#a3405a" }}>
            the right one.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#6b5256" }}>
          Founder-led matchmaking in Mumbai · since 2015
        </div>
      </div>
    ),
    size,
  );
}
