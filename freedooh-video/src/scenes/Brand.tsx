import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "../theme";

const BrandInner = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      <Interactive.Div
        name="Logo"
        style={{
          fontFamily,
          fontWeight: 900,
          fontSize: 170,
          color: "white",
          letterSpacing: -4,
          scale: interpolate(frame, [0, 0.8 * fps], [0.6, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Free<span style={{ color: "#0A1F33" }}>D</span>ooH
      </Interactive.Div>
      <Interactive.Div
        name="Brand tagline"
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 88,
          lineHeight: 1.1,
          color: "#0A1F33",
          textAlign: "center",
          marginTop: 80,
          paddingLeft: 90,
          paddingRight: 90,
          opacity: interpolate(frame, [0.7 * fps, 1.3 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.7 * fps, 1.3 * fps], ["0px 50px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Powerbank grátis por até 24 horas
      </Interactive.Div>
      <Interactive.Div
        name="Brand pill"
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 46,
          color: "white",
          backgroundColor: "#0A1F33",
          borderRadius: 999,
          padding: "22px 50px",
          marginTop: 70,
          opacity: interpolate(frame, [1.4 * fps, 1.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Pegue · Use · Devolva
      </Interactive.Div>
    </>
  );
};

export const Brand = Interactive.create({
  Component: BrandInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
