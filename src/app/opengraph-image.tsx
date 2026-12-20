import { ImageResponse } from "next/og";

export const alt = "Founder House Ventures, a venture studio building honest products for India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#14120f", color: "#f4efe6", fontSize: 80, fontWeight: 700, letterSpacing: -2 }}>
      <div style={{ fontSize: 30, color: "#c9a46a", marginBottom: 24 }}>FOUNDER HOUSE VENTURES</div>
      <div>Small, honest products</div>
      <div>for India.</div>
    </div>,
    size,
  );
}
