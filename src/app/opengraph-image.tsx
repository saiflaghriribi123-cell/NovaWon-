import { ImageResponse } from "next/og";

export const alt = "NovaWon — Web Studio & Digital Portfolio";
export const size = { width: 1200, height: 630 };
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
          background: "#070b0a",
          color: "#f4f7f5",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            color: "#6ee7b7",
            fontSize: 28,
            letterSpacing: 4,
          }}
        >
          NOVAWON
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
            Web Studio & Digital Portfolio
          </div>
          <div style={{ fontSize: 28, color: "#b7c7c0" }}>
            Rabat, Morocco · Remote · AR / FR / EN
          </div>
        </div>
        <div style={{ fontSize: 24, color: "#34d399" }}>
          Professional websites and web apps
        </div>
      </div>
    ),
    size,
  );
}
