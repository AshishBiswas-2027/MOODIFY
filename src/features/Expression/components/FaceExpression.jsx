import { useEffect, useRef, useState } from "react";
import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";

export default function FaceExpression() {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const animationRef = useRef(null);
  

  const [expression, setExpression] = useState("Detecting...");

  const init = async () => {
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm",
    );

    landmarkerRef.current = await FaceLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task",
      },
      outputFaceBlendshapes: true,
      runningMode: "VIDEO",
      numFaces: 1,
    });

    let stream

    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
    await videoRef.current.play();

    detect();
  };

  const detect = () => {
    if (!landmarkerRef.current || !videoRef.current) return;

    const results = landmarkerRef.current.detectForVideo(
      videoRef.current,
      performance.now(),
    );

    if (!results.faceBlendshapes?.length) return;

    const blendshapes = results.faceBlendshapes[0].categories;

    const get = (name) =>
      blendshapes.find((b) => b.categoryName === name)?.score || 0;

    // 🔥 Collect MANY facial signals
    const signals = {
      smileL: get("mouthSmileLeft"),
      smileR: get("mouthSmileRight"),
      frownL: get("mouthFrownLeft"),
      frownR: get("mouthFrownRight"),
      jawOpen: get("jawOpen"),
      browUp: get("browInnerUp"),
      browDownL: get("browDownLeft"),
      browDownR: get("browDownRight"),
      cheekRaiseL: get("cheekPuff"),
      eyeWideL: get("eyeWideLeft"),
      eyeWideR: get("eyeWideRight"),
      eyeSquintL: get("eyeSquintLeft"),
      eyeSquintR: get("eyeSquintRight"),
      mouthPressL: get("mouthPressLeft"),
      mouthPressR: get("mouthPressRight"),
    };

    // 🔥 Compute emotion scores (weighted)
    const scores = {
      happy:
        (signals.smileL + signals.smileR) * 0.6 +
        (signals.cheekRaiseL || 0) * 0.4,

      surprised:
        signals.jawOpen * 0.5 +
        (signals.eyeWideL + signals.eyeWideR) * 0.5 +
        signals.browUp * 0.3,

      sad:
        (signals.frownL + signals.frownR) * 0.6 +
        (signals.browDownL + signals.browDownR) * 0.4,

      angry:
        (signals.browDownL + signals.browDownR) * 0.6 +
        (signals.mouthPressL + signals.mouthPressR) * 0.4 +
        (signals.eyeSquintL + signals.eyeSquintR) * 0.3,

      relaxed:
        (signals.eyeSquintL + signals.eyeSquintR) * 0.4 +
        (signals.smileL + signals.smileR) * 0.2,

      confused:
        signals.browUp * 0.4 + (signals.eyeWideL + signals.eyeWideR) * 0.3,
    };

    // 🔥 pick strongest mood
    let mood = "Neutral";
    let maxScore = 0.25; // minimum confidence

    Object.entries(scores).forEach(([key, value]) => {
      if (value > maxScore) {
        maxScore = value;
        mood = key;
      }
    });

    // 🔥 pretty labels (for UI + music mapping)
    const moodMap = {
      happy: "Happy 😄",
      sad: "Sad 😢",
      surprised: "Surprised 😲",
      angry: "Angry 😠",
      relaxed: "Relaxed 😌",
      confused: "Confused 😕",
      Neutral: "Neutral 😐",
    };

    setExpression(moodMap[mood] || "Neutral 😐");
  };

  useEffect(() => {
    init();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      if (landmarkerRef.current) {
        landmarkerRef.current.close();
      }

      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <video
        ref={videoRef}
        style={{ width: "400px", borderRadius: "12px" }}
        playsInline
      />
      <h2>{expression}</h2>
      <button onClick={detect}>Detect expression</button>
    </div>
  );
}
