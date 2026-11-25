import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "../theme";

const Counter = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const value = Math.round(
    interpolate(frame, [0, 1.6 * fps], [0, 50000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }),
  );
  return <>{value.toLocaleString("pt-BR")}+</>;
};

const TractionInner = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      <Interactive.Div
        name="Rentals counter"
        style={{
          fontFamily,
          fontWeight: 900,
          fontSize: 190,
          color: "#0A1F33",
          letterSpacing: -6,
        }}
      >
        <Counter />
      </Interactive.Div>
      <Interactive.Div
        name="Rentals label"
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 64,
          color: "#0A1F33",
          marginTop: 10,
          marginBottom: 110,
        }}
      >
        aluguéis de powerbanks
      </Interactive.Div>
      <Interactive.Div
        name="Seal ESG"
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 52,
          color: "white",
          backgroundColor: "#0A1F33",
          borderRadius: 30,
          padding: "30px 50px",
          marginBottom: 30,
          opacity: interpolate(frame, [1.4 * fps, 1.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [1.4 * fps, 1.9 * fps], [0.8, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
            output: "perceptual-scale",
          }),
        }}
      >
        ✓ Selo SESI ESG
      </Interactive.Div>
      <Interactive.Div
        name="Seal DTI"
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 52,
          color: "white",
          backgroundColor: "#0A1F33",
          borderRadius: 30,
          padding: "30px 50px",
          textAlign: "center",
          opacity: interpolate(frame, [1.9 * fps, 2.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [1.9 * fps, 2.4 * fps], [0.8, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
            output: "perceptual-scale",
          }),
        }}
      >
        ✓ Reconhecida pela rede DTI
      </Interactive.Div>
    </>
  );
};

export const Traction = Interactive.create({
  Component: TractionInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
