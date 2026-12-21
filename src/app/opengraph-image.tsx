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
          background: "linear-gradient(135deg, #fffaf6 0%, #fbecee 100%)",
          color: "#3b1835",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40 }}>
          Eazy<span style={{ color: "#9d174d" }}>Wed</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -3 }}>Not just a match,</div>
          <div style={{ fontSize: 96, lineHeight: 1.05, letterSpacing: -3, color: "#9d174d" }}>
            the right one.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#484048" }}>
          Founder-led matchmaking in Mumbai · since 2015
        </div>
      </div>
    ),
    size,
  );
}
