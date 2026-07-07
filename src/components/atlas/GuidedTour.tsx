import React from "react";
import type { TourStep } from "../../types/atlas";

// Floating button that starts the walkthrough (shown when the tour is idle).
export const TourLauncher: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <button
    type="button"
    onClick={onStart}
    className="cc-glass cc-iri-border cc-fade-in"
    style={{
      position: "absolute",
      bottom: 18,
      left: "50%",
      transform: "translateX(-50%)",
      borderRadius: 999,
      padding: "10px 22px",
      cursor: "pointer",
      fontFamily: "var(--ui)",
      fontSize: 11,
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "#3a3d4c",
      zIndex: 12,
    }}
  >
    ✦ Guided Tour
  </button>
);

interface PanelProps {
  steps: TourStep[];
  index: number;
  onNext: () => void;
  onBack: () => void;
  onExit: () => void;
}

// The stepper shown while a tour is running.
export const TourPanel: React.FC<PanelProps> = ({
  steps,
  index,
  onNext,
  onBack,
  onExit,
}) => {
  const step = steps[index];
  if (!step) return null;
  const isLast = index === steps.length - 1;
  const nextLabel = isLast ? "Finish" : step.enterWorld ? "Enter world →" : "Next →";

  return (
    <div
      className="cc-glass cc-fade-in"
      style={{
        position: "absolute",
        bottom: 18,
        left: "50%",
        transform: "translateX(-50%)",
        width: "min(580px, 94vw)",
        borderRadius: 18,
        padding: "16px 20px 14px",
        // Above the WorldViewer (z 30) so the stepper survives entering a world.
        zIndex: 40,
      }}
    >
      {/* header row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <span className="cc-label" style={{ fontSize: 8.5, color: "#9398aa" }}>
          Guided Tour · {index + 1} / {steps.length} · ← → keys
        </span>
        <button
          type="button"
          onClick={onExit}
          aria-label="Exit tour"
          style={{
            background: "transparent",
            border: "none",
            color: "#9398aa",
            fontSize: 17,
            cursor: "pointer",
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>

      <div
        className="cc-serif"
        style={{
          fontSize: 21,
          fontStyle: "italic",
          color: "#2b2d3a",
          lineHeight: 1.15,
          marginBottom: 6,
        }}
      >
        {step.title}
      </div>
      <p
        style={{
          fontSize: 13.5,
          lineHeight: 1.5,
          color: "#5b5f72",
          margin: "0 0 14px",
        }}
      >
        {step.narration}
      </p>

      {/* footer: progress dots + nav */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", gap: 6 }}>
          {steps.map((_, i) => (
            <span
              key={i}
              style={{
                width: i === index ? 18 : 6,
                height: 6,
                borderRadius: 999,
                background: i === index ? "var(--holo)" : "rgba(43,45,58,0.16)",
                transition: "width 0.25s ease",
              }}
            />
          ))}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            onClick={onBack}
            disabled={index === 0}
            style={{
              border: "none",
              background: "transparent",
              borderRadius: 10,
              padding: "8px 14px",
              cursor: index === 0 ? "default" : "pointer",
              fontFamily: "var(--ui)",
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: index === 0 ? "#c2c6d4" : "#5b5f72",
            }}
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={onNext}
            className="cc-iri-border"
            style={{
              border: "none",
              background: "rgba(255,255,255,0.7)",
              borderRadius: 10,
              padding: "8px 18px",
              cursor: "pointer",
              fontFamily: "var(--ui)",
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#3a3d4c",
            }}
          >
            {nextLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
