import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "../theme";

const EsgInner = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      <Interactive.Div
        name="Leaf"
        style={{
          fontSize: 200,
          rotate: interpolate(frame, [0, 3 * fps], ["-10deg", "10deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.45, 0, 0.55, 1),
          }),
        }}
      >
        🌱
      </Interactive.Div>
      <Interactive.Div
        name="ESG title"
        style={{
          fontFamily,
          fontWeight: 900,
          fontSize: 104,
          lineHeight: 1.05,
          color: "white",
          textAlign: "center",
          marginTop: 30,
          marginBottom: 80,
          paddingLeft: 90,
          paddingRight: 90,
        }}
      >
        Energia que cuida do planeta
      </Interactive.Div>
      <Interactive.Div
        name="ESG item 1"
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 54,
          color: "#E8F5E9",
          marginBottom: 34,
          opacity: interpolate(frame, [0.5 * fps, 1 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Operação carbono zero
      </Interactive.Div>
      <Interactive.Div
        name="ESG item 2"
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 54,
          color: "#E8F5E9",
          marginBottom: 34,
          opacity: interpolate(frame, [0.9 * fps, 1.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Reciclagem de lixo eletrônico
      </Interactive.Div>
      <Interactive.Div
        name="ESG item 3"
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 54,
          color: "#E8F5E9",
          marginBottom: 34,
          opacity: interpolate(frame, [1.3 * fps, 1.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Mídia em papel semente
      </Interactive.Div>
      <Interactive.Div
        name="ESG item 4"
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 54,
          color: "#E8F5E9",
          opacity: interpolate(frame, [1.7 * fps, 2.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Alinhada aos ODS da ONU
      </Interactive.Div>
    </>
  );
};

export const Esg = Interactive.create({
  Component: EsgInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
