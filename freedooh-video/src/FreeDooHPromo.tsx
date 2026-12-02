import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { useVideoConfig } from "remotion";
import { Brand } from "./scenes/Brand";
import { Cta } from "./scenes/Cta";
import { Esg } from "./scenes/Esg";
import { Hook } from "./scenes/Hook";
import { Traction } from "./scenes/Traction";
import { TripleWin } from "./scenes/TripleWin";

// 6 cenas (3.5 + 3.5 + 4 + 4 + 4 + 4 = 23s) − 5 transições de 0.5s = 20.5s
export const FreeDooHPromo = () => {
  const { fps } = useVideoConfig();
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={3.5 * fps}>
        <Hook
          name="Hook scene"
          style={{
            backgroundColor: "#0A1F33",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Brand" durationInFrames={3.5 * fps}>
        <Brand
          name="Brand scene"
          style={{
            backgroundColor: "#00E676",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Triple win" durationInFrames={4 * fps}>
        <TripleWin
          name="Triple win scene"
          style={{
            backgroundColor: "#0A1F33",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Traction" durationInFrames={4 * fps}>
        <Traction
          name="Traction scene"
          style={{
            backgroundColor: "#FFC400",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="ESG" durationInFrames={4 * fps}>
        <Esg
          name="ESG scene"
          style={{
            backgroundColor: "#1B5E20",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="CTA" durationInFrames={4 * fps}>
        <Cta
          name="CTA scene"
          style={{
            backgroundColor: "#0A1F33",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
