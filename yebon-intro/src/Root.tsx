import "./index.css";
import { Composition } from "remotion";
import { YebonIntro } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="YebonIntro"
      component={YebonIntro}
      durationInFrames={210}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
