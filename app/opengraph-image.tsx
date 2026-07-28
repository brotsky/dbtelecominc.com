import { ImageResponse } from "next/og";

export const alt = "DB Telecom Inc. — Technology, beautifully integrated.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded share image, generated dynamically. Edit the copy below and every
// share preview (OG + Twitter) updates on the next deploy.
export default function OpengraphImage() {
  const champagne = "#c6a46a";
  const ivory = "#f5f0e7";
  const muted = "#b8b3aa";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 84px",
          backgroundColor: "#0b0b0a",
          backgroundImage:
            "radial-gradient(1100px 700px at 88% -12%, rgba(198,164,106,0.22), transparent 60%), radial-gradient(900px 600px at 6% 120%, rgba(198,164,106,0.08), transparent 55%)",
          color: ivory,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* inset border */}
        <div
          style={{
            position: "absolute",
            top: 22,
            left: 22,
            right: 22,
            bottom: 22,
            border: "1px solid rgba(198,164,106,0.28)",
          }}
        />

        {/* brand row */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 62,
              height: 62,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: `2px solid ${champagne}`,
              color: "#dfc38d",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            DB
          </div>
          <div
            style={{
              marginLeft: 22,
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 8,
              textTransform: "uppercase",
            }}
          >
            Telecom Inc.
          </div>
        </div>

        {/* headline block */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: champagne,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 5,
              textTransform: "uppercase",
            }}
          >
            California Licensed · Residential + Commercial
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -1,
              marginTop: 22,
              maxWidth: 940,
            }}
          >
            Technology, beautifully integrated.
          </div>
          <div style={{ display: "flex", width: 96, height: 3, backgroundColor: champagne, marginTop: 30 }} />
          <div style={{ display: "flex", fontSize: 27, color: "#d8d3c9", marginTop: 22 }}>
            Smart Home · Lighting · Networking · Security · Access Control
          </div>
        </div>

        {/* footer row */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 24, color: muted }}>(818) 616-3060</div>
            <div style={{ fontSize: 17, color: "#8c8578", letterSpacing: 3, marginTop: 8, textTransform: "uppercase" }}>
              CSLB #1119513
            </div>
          </div>
          <div style={{ fontSize: 26, color: "#dfc38d", fontWeight: 600, letterSpacing: 2 }}>
            dbtelecominc.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
