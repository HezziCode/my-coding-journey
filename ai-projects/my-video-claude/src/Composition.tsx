import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Sequence } from "remotion";

// ============ SCENE 1: Chaotic AI Generation ============
const ChaosScene: React.FC<{ fps: number }> = ({ fps }) => {
  const frame = useCurrentFrame();
  const duration = 5 * fps;

  // Multiple floating windows with code/designs
  const windows = [
    { x: 50, y: 100, delay: 0, color: "#00ff88" },
    { x: 400, y: 150, delay: 10, color: "#00ccff" },
    { x: 250, y: 350, delay: 20, color: "#ff00ff" },
    { x: 600, y: 250, delay: 5, color: "#ffaa00" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a", overflow: "hidden" }}>
      {/* Background grid effect */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(0, 255, 136, 0.05) 25%, rgba(0, 255, 136, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 136, 0.05) 75%, rgba(0, 255, 136, 0.05) 76%, transparent 77%, transparent),
                            linear-gradient(90deg, transparent 24%, rgba(0, 255, 136, 0.05) 25%, rgba(0, 255, 136, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 136, 0.05) 75%, rgba(0, 255, 136, 0.05) 76%, transparent 77%, transparent)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Chaotic floating windows */}
      {windows.map((w, i) => {
        const windowAppear = interpolate(frame, [w.delay, w.delay + 15], [0, 1], {
          extrapolateRight: "clamp",
        });
        const windowX = interpolate(frame, [w.delay, duration], [w.x, w.x + Math.sin(frame * 0.1) * 30], {
          extrapolateRight: "clamp",
        });
        const windowY = interpolate(frame, [w.delay, duration], [w.y, w.y + Math.cos(frame * 0.08) * 40], {
          extrapolateRight: "clamp",
        });
        const windowRotate = interpolate(frame, [w.delay, duration], [0, Math.sin(frame * 0.05) * 5], {
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: windowX,
              top: windowY,
              width: 200,
              height: 120,
              border: `2px solid ${w.color}`,
              backgroundColor: "rgba(10, 10, 10, 0.8)",
              opacity: windowAppear,
              transform: `rotate(${windowRotate}deg) scale(${0.8 + windowAppear * 0.2})`,
              boxShadow: `0 0 20px ${w.color}80`,
              padding: "12px",
              fontSize: "10px",
              fontFamily: "monospace",
              color: w.color,
              overflow: "hidden",
              filter: `blur(${Math.abs(Math.sin(frame * 0.02)) * 0.5}px)`,
            }}
          >
            <div>const AI = "generating";</div>
            <div style={{ marginTop: "8px", opacity: 0.6 }}>$ npm run build</div>
            <div style={{ marginTop: "8px", opacity: 0.6 }}>→ 1247ms</div>
          </div>
        );
      })}

      {/* Floating notifications/popups */}
      {[0, 20, 40, 60].map((notifDelay) => {
        const notifOpacity = interpolate(frame, [notifDelay, notifDelay + 10, notifDelay + 25], [0, 1, 0], {
          extrapolateRight: "clamp",
        });
        const notifY = interpolate(frame, [notifDelay, notifDelay + 30], [300, 50], {
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={`notif-${notifDelay}`}
            style={{
              position: "absolute",
              right: 30,
              top: notifY,
              padding: "12px 16px",
              backgroundColor: "rgba(0, 255, 136, 0.1)",
              border: "1px solid rgba(0, 255, 136, 0.5)",
              borderRadius: "4px",
              color: "#00ff88",
              fontSize: "12px",
              opacity: notifOpacity,
              fontFamily: "monospace",
            }}
          >
            ✓ Component compiled
          </div>
        );
      })}

      {/* Subtle text overlay */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "24px",
          fontWeight: "bold",
          color: "#ffffff",
          opacity: interpolate(frame, [duration - 30, duration], [0.3, 0]),
          fontFamily: "Arial, sans-serif",
          letterSpacing: "2px",
        }}
      >
        Code. Design. Video. Generated.
      </div>
    </AbsoluteFill>
  );
};

// ============ SCENE 2: Silence/Freeze ============
const SilenceScene: React.FC<{ fps: number }> = ({ fps }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ fontSize: "40px", color: "#ffffff", opacity: 0.3 }}>...</div>
    </AbsoluteFill>
  );
};

// ============ SCENE 3: Calm Focus ============
const CalmScene: React.FC<{ fps: number }> = ({ fps }) => {
  const frame = useCurrentFrame();
  const duration = 5 * fps;

  // Person/workspace theme
  const textOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Minimal workspace representation */}
      <div
        style={{
          width: 400,
          height: 300,
          backgroundColor: "#f5f5f5",
          borderRadius: "8px",
          padding: "24px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
          fontFamily: "monospace",
          fontSize: "14px",
          color: "#333",
          opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <div style={{ marginBottom: "16px", opacity: 0.5 }}>~/project</div>
        <div
          style={{
            opacity: textOpacity,
            animation: "none",
          }}
        >
          What are we building?
        </div>
        {/* Cursor blink */}
        <div
          style={{
            display: "inline-block",
            width: "2px",
            height: "16px",
            backgroundColor: "#333",
            marginLeft: "4px",
            animation: "blink 1s infinite",
            opacity: textOpacity,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============ SCENE 4: Final Message ============
const FinalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ textAlign: "center", opacity: textOpacity }}>
        <div
          style={{
            fontSize: "48px",
            fontWeight: "bold",
            color: "#ffffff",
            lineHeight: "1.4",
            letterSpacing: "1px",
            maxWidth: "600px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          Execution is automated.
          <br />
          Clarity is rare.
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const MyComposition: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* Scene 1: Chaos (0-5s) */}
      <Sequence from={0} durationInFrames={5 * fps}>
        <ChaosScene fps={fps} />
      </Sequence>

      {/* Scene 2: Silence (5-8s) */}
      <Sequence from={5 * fps} durationInFrames={3 * fps}>
        <SilenceScene fps={fps} />
      </Sequence>

      {/* Scene 3: Calm (8-13s) */}
      <Sequence from={8 * fps} durationInFrames={5 * fps}>
        <CalmScene fps={fps} />
      </Sequence>

      {/* Scene 4: Final Message (13-15s) */}
      <Sequence from={13 * fps} durationInFrames={2 * fps}>
        <FinalScene />
      </Sequence>
    </AbsoluteFill>
  );
};
