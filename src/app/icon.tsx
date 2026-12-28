import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070b0a",
          color: "#6ee7b7",
          fontSize: 36,
          fontWeight: 700,
          borderRadius: 16,
        }}
      >
        N
      </div>
    ),
    size,
  );
}
