import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "./index.css";

const PRETENDARD = "'Pretendard Variable', Pretendard, -apple-system, sans-serif";
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export const YebonIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fade = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);
  const up = (delay: number, from = 26) =>
    spring({ frame, fps, from, to: 0, config: { damping: 14, stiffness: 80 }, delay });

  const endFade = interpolate(frame, [durationInFrames - 28, durationInFrames - 5], [1, 0], clamp);
  const lineW = interpolate(frame, [45, 85], [0, 340], clamp);

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #FDFCFA 0%, #F5F0EA 60%, #EDE8E1 100%)",
      }}
    >
      {/* Subtle center radial */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 48%, rgba(200, 185, 165, 0.18) 0%, transparent 70%)",
        }}
      />

      <AbsoluteFill style={{ opacity: endFade }}>
        {/* Top-left: YEBON ECM CLINIC */}
        <div
          style={{
            position: "absolute",
            top: 48,
            left: 56,
            opacity: fade(100, 130),
            color: "#A89880",
            fontSize: 13,
            letterSpacing: 4,
            fontFamily: PRETENDARD,
            fontWeight: 400,
          }}
        >
          YEBON ECM CLINIC
        </div>

        {/* Bottom-left: copyright */}
        <div
          style={{
            position: "absolute",
            bottom: 48,
            right: 56,
            opacity: fade(110, 140),
            color: "#A89880",
            fontSize: 13,
            letterSpacing: 2,
            fontFamily: PRETENDARD,
            fontWeight: 300,
          }}
        >
          © 2025 예본한의원. All rights reserved.
        </div>

        {/* Center content */}
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* 예본한의원 */}
          <div
            style={{
              transform: `translateY(${up(15)}px)`,
              opacity: fade(15, 52),
            }}
          >
            <span
              style={{
                fontSize: 96,
                fontWeight: 700,
                color: "#1C1814",
                letterSpacing: 20,
                fontFamily: PRETENDARD,
                display: "block",
              }}
            >
              예본한의원
            </span>
          </div>

          {/* Divider line */}
          <div
            style={{
              width: lineW,
              height: 1,
              backgroundColor: "#C4B49A",
              margin: "24px 0 22px",
              opacity: fade(45, 70),
            }}
          />

          {/* 근골격계 운동요법 */}
          <div
            style={{
              transform: `translateY(${up(62, 18)}px)`,
              opacity: fade(62, 96),
            }}
          >
            <span
              style={{
                fontSize: 30,
                fontWeight: 300,
                color: "#5A5048",
                letterSpacing: 10,
                fontFamily: PRETENDARD,
                display: "block",
                textAlign: "center",
              }}
            >
              근골격계 운동요법
            </span>
          </div>

        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
