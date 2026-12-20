import { useEffect, useRef, useState } from "react";
import { detect, init } from "../utils/utils";
import RecommendationEngine from "../../recommendations/RecommendationEngine";

export default function FaceExpression() {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const requestRef = useRef(null);

  const [expression, setExpression] = useState("Detecting...");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let active = true;

    const setup = async () => {
      await init({ landmarkerRef, videoRef, streamRef });
      if (active) setIsReady(true);
    };

    setup();

    return () => {
      active = false;
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (landmarkerRef.current) landmarkerRef.current.close();
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const loop = () => {
      detect({ landmarkerRef, videoRef, setExpression });
      requestRef.current = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isReady]);

  return (
    <div className="dashboard-container">
      <div className="camera-container">
        <video
          ref={videoRef}
          playsInline
          autoPlay
          muted
        />
        <div className="mood-overlay">
          {expression}
        </div>
      </div>
      
      {expression !== "Detecting..." && (
        <RecommendationEngine mood={expression} />
      )}
    </div>
  );
}
