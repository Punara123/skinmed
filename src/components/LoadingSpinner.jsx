import { useEffect, useState } from "react";

const analysisSteps = [
  [10,  "Loading AI model..."],
  [30,  "Preprocessing image..."],
  [55,  "Running skin analysis..."],
  [75,  "Cross-referencing database..."],
  [90,  "Generating recommendations..."],
  [100, "Analysis complete!"],
];

function LoadingSpinner({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [label, setLabel]       = useState("Initializing model...");

  useEffect(() => {
    let idx = 0;
    const tick = () => {
      if (idx >= analysisSteps.length) {
        setTimeout(onDone, 600);
        return;
      }
      const [pct, msg] = analysisSteps[idx++];
      setProgress(pct);
      setLabel(msg);
      setTimeout(tick, 900);
    };
    const t = setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="analysis-wrap">
      <span className="ai-icon">🧠</span>
      <h3>Analyzing your skin image...</h3>
      <p>
        Our AI model is processing your image and patient data.<br />
        This usually takes 10–15 seconds.
      </p>
      <div className="progress-bar-wrap">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <p className="progress-label">{label}</p>
    </div>
  );
}

export default LoadingSpinner;