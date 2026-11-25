import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "../theme";

const Battery = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        width: 300,
        height: 520,
        border: "18px solid white",
        borderRadius: 48,
        position: "relative",
        padding: 18,
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -60,
          left: 95,
          width: 110,
          height: 42,
          background: "white",
          borderRadius: "14px 14px 0 0",
        }}
      />
      <div
        style={{
          width: "100%",
          borderRadius: 24,
          height: `${interpolate(frame, [0, 2 * fps], [90, 6], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.45, 0, 0.55, 1),
          })}%`,
          backgroundColor: frame > 1.2 * fps ? "#FF3B30" : "#FFC400",
        }}
      />
    </div>
  );
};

const HookInner = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      <Battery />
      <Interactive.Div
        name="Hook title"
        style={{
          fontFamily,
          fontWeight: 900,
          fontSize: 120,
          lineHeight: 1.05,
          color: "white",
          textAlign: "center",
          marginTop: 110,
          paddingLeft: 90,
          paddingRight: 90,
          opacity: interpolate(frame, [0.3 * fps, 0.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.3 * fps, 0.9 * fps], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Bateria acabando?
      </Interactive.Div>
      <Interactive.Div
        name="Hook subtitle"
        style={{
          fontFamily,
          fontWeight: 500,
          fontSize: 54,
          color: "#B8C7D9",
          textAlign: "center",
          marginTop: 40,
          opacity: interpolate(frame, [1.2 * fps, 1.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        A gente resolve. De graça.
      </Interactive.Div>
    </>
  );
};

export const Hook = Interactive.create({
  Component: HookInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
