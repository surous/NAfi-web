import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "NAFI Solutions — Clean, dependable software for modern businesses.";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px 80px",
          backgroundColor: "#090D0B",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(34, 197, 139, 0.22), transparent 55%)",
          color: "#F3F5F4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              backgroundColor: "#22C58B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#090D0B",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            N
          </div>
          <div style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            NAFI <span style={{ color: "#9CA8A2", fontWeight: 400 }}>Solutions</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "880px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Clean, dependable software for modern businesses.
          </div>
          <div style={{ fontSize: "24px", color: "#9CA8A2", lineHeight: 1.4 }}>
            Custom websites, mobile apps, GULBETOPS & EDUCORE — built in Adama, Ethiopia.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#9CA8A2",
          }}
        >
          <span>nafisolutions.com.et</span>
          <span style={{ color: "#22C58B" }}>Adama, Ethiopia</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
