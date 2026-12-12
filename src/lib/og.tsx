import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

export function og(title: string) {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#3a1210", color: "#faf3e7", border: "16px solid #deb35a" }}>
      <div style={{ fontSize: 36, color: "#deb35a" }}>KundaliPad</div>
      <div style={{ fontSize: 64, marginTop: 24, lineHeight: 1.2 }}>{title}</div>
    </div>,
    ogSize,
  );
}
