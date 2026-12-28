import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Alder House — Bar, kitchen and late rooms in Príncipe Real, Lisbon. Come for dinner. Stay for the night.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const [serifRegular, serifItalic] = await Promise.all([
  readFile(join(process.cwd(), "src/app/fonts/InstrumentSerif-Regular.ttf")),
  readFile(join(process.cwd(), "src/app/fonts/InstrumentSerif-Italic.ttf")),
]);

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background: "#f4eee3",
          color: "#16231d",
          fontFamily: "Instrument Serif",
        }}
      >
        {/* Main copy */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            width: "790px",
            height: "100%",
            padding: "50px 58px 44px 64px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: "22px",
              borderBottom: "1.5px solid rgba(22, 35, 29, 0.18)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "13px" }}>
              <svg width="30" height="30" viewBox="0 0 64 64" fill="none">
                <path
                  d="M32 11c-8.7 6.3-13 13.4-13 21.3C19 41 24.8 47 32 47s13-6 13-14.7C45 24.4 40.7 17.3 32 11Z"
                  stroke="#1f3d31"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  d="M32 20v34M32 33l-6.5-6.5M32 39l6.5-6.5"
                  stroke="#1f3d31"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="32" cy="36" r="3.4" fill="#d6922f" />
              </svg>
              <span
                style={{
                  display: "flex",
                  gap: "0.24em",
                  fontSize: "38px",
                  lineHeight: 1,
                }}
              >
                <span>Alder</span>
                <span style={{ fontStyle: "italic" }}>House</span>
              </span>
            </div>
            <span
              style={{
                fontSize: "21px",
                fontStyle: "italic",
                lineHeight: 1,
                color: "#5d6a61",
              }}
            >
              Est. 2016 — Príncipe Real, Lisbon
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: "54px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "0.2em",
                fontSize: "116px",
                lineHeight: 0.9,
                letterSpacing: "-0.035em",
              }}
            >
              <span>Come for</span>
              <span style={{ fontStyle: "italic", color: "#1f3d31" }}>
                dinner.
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "0.2em",
                fontSize: "116px",
                lineHeight: 0.9,
                letterSpacing: "-0.035em",
                marginTop: "8px",
              }}
            >
              <span style={{ color: "#8f570d" }}>Stay</span>
              <span>for the night.</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "auto",
              paddingTop: "24px",
              borderTop: "1.5px solid rgba(22, 35, 29, 0.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontSize: "22px",
                lineHeight: 1,
                color: "#2c3b33",
              }}
            >
              <span
                style={{
                  display: "flex",
                  width: "9px",
                  height: "9px",
                  borderRadius: "50%",
                  background: "#d6922f",
                }}
              />
              <span>Wood-fired kitchen · Cocktails · Late rooms</span>
            </div>
            <div
              style={{
                fontSize: "23px",
                fontStyle: "italic",
                lineHeight: 1,
                color: "#1f3d31",
              }}
            >
              Book a table →
            </div>
          </div>
        </div>

        {/* Green side panel */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "410px",
            height: "100%",
            padding: "54px 46px 46px",
            background: "#1f3d31",
            color: "#f8f2e7",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "85px",
              left: "-78px",
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              border: "1.5px solid rgba(233, 192, 122, 0.35)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-120px",
              right: "-110px",
              width: "380px",
              height: "380px",
              borderRadius: "50%",
              background: "rgba(214, 146, 47, 0.16)",
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: "19px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#e9c07a",
              fontFamily: "sans-serif",
            }}
          >
            <span>No. 14</span>
            <span>Rua da Rosa</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              marginTop: "64px",
            }}
          >
            <span style={{ fontSize: "84px", lineHeight: 0.9 }}>Bar,</span>
            <span style={{ fontSize: "84px", lineHeight: 0.9 }}>kitchen</span>
            <span
              style={{
                fontSize: "84px",
                lineHeight: 0.9,
                fontStyle: "italic",
                color: "#e9c07a",
              }}
            >
              &amp; late rooms.
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              paddingTop: "22px",
              borderTop: "1.5px solid rgba(248, 242, 231, 0.2)",
              fontSize: "21px",
              lineHeight: 1.25,
              color: "rgba(248, 242, 231, 0.78)",
            }}
          >
            <span>Tue–Sun · Lunch, dinner &amp; late</span>
            <span style={{ fontStyle: "italic", color: "#e9c07a" }}>
              Alder House — a fictional demo venue
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Instrument Serif",
          data: serifRegular,
          style: "normal",
          weight: 400,
        },
        {
          name: "Instrument Serif",
          data: serifItalic,
          style: "italic",
          weight: 400,
        },
      ],
    },
  );
}
