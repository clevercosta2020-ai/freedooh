import { Composition } from "remotion";
import { FreeDooHPromo } from "./FreeDooHPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FreeDooHPromo"
        component={FreeDooHPromo}
        durationInFrames={615}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
