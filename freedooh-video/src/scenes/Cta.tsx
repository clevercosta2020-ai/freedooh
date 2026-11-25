import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "../theme";

const CtaInner = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      <Interactive.Div
        name="Vision label"
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 48,
          color: "#00E676",
          letterSpacing: 6,
        }}
      >
        VISÃO 2030
      </Interactive.Div>
      <Interactive.Div
        name="Vision text"
        style={{
          fontFamily,
          fontWeight: 900,
          fontSize: 96,
          lineHeight: 1.08,
          color: "white",
          textAlign: "center",
          marginTop: 30,
          paddingLeft: 90,
          paddingRight: 90,
        }}
      >
        50 mil powerbanks nas cidades do Brasil
      </Interactive.Div>
      <Interactive.Div
        name="CTA url"
        style={{
          fontFamily,
          fontWeight: 900,
          fontSize: 80,
          color: "#0A1F33",
          backgroundColor: "#00E676",
          borderRadius: 999,
          padding: "34px 70px",
          marginTop: 120,
          scale: interpolate(frame, [0.8 * fps, 1.3 * fps, 2 * fps, 2.5 * fps], [0.7, 1, 1, 1.06], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [0.8 * fps, 1.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        freedooh.com
      </Interactive.Div>
      <Interactive.Div
        name="Origin"
        style={{
          fontFamily,
          fontWeight: 500,
          fontSize: 44,
          color: "#B8C7D9",
          marginTop: 60,
          opacity: interpolate(frame, [1.4 * fps, 1.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Nascida em Curitiba · Smart City
      </Interactive.Div>
    </>
  );
};

export const Cta = Interactive.create({
  Component: CtaInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
