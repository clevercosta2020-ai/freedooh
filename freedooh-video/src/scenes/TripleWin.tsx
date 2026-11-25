import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "../theme";

const TripleWinInner = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      <Interactive.Div
        name="Triple win title"
        style={{
          fontFamily,
          fontWeight: 900,
          fontSize: 88,
          color: "white",
          textAlign: "center",
          marginBottom: 80,
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Todo mundo <span style={{ color: "#00E676" }}>ganha</span>
      </Interactive.Div>
      <Interactive.Div
        name="Card users"
        style={{
          fontFamily,
          width: 880,
          padding: "44px 56px",
          borderRadius: 40,
          backgroundColor: "#12324F",
          color: "white",
          marginBottom: 40,
          opacity: interpolate(frame, [0.4 * fps, 0.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.4 * fps, 0.9 * fps], ["-120px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 900, color: "#00E676" }}>Você</div>
        <div style={{ fontSize: 46, fontWeight: 500, marginTop: 8 }}>Carga grátis, onde estiver</div>
      </Interactive.Div>
      <Interactive.Div
        name="Card venues"
        style={{
          fontFamily,
          width: 880,
          padding: "44px 56px",
          borderRadius: 40,
          backgroundColor: "#12324F",
          color: "white",
          marginBottom: 40,
          opacity: interpolate(frame, [0.9 * fps, 1.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.9 * fps, 1.4 * fps], ["120px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 900, color: "#FFC400" }}>Locais parceiros</div>
        <div style={{ fontSize: 46, fontWeight: 500, marginTop: 8 }}>+20% de tempo de permanência</div>
      </Interactive.Div>
      <Interactive.Div
        name="Card brands"
        style={{
          fontFamily,
          width: 880,
          padding: "44px 56px",
          borderRadius: 40,
          backgroundColor: "#12324F",
          color: "white",
          opacity: interpolate(frame, [1.4 * fps, 1.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [1.4 * fps, 1.9 * fps], ["-120px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 900, color: "#40C4FF" }}>Marcas</div>
        <div style={{ fontSize: 46, fontWeight: 500, marginTop: 8 }}>Mídia DOOH programática e hiperlocal</div>
      </Interactive.Div>
    </>
  );
};

export const TripleWin = Interactive.create({
  Component: TripleWinInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
