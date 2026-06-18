import "./index.css";
import { Composition } from "remotion";
import { YebonIntro } from "./Composition";
import { YebonIntroShorts } from "./CompositionShorts";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="YebonIntro"
        component={YebonIntro}
        durationInFrames={210}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="YebonIntroShorts"
        component={YebonIntroShorts}
        durationInFrames={210}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
