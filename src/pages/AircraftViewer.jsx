import { useEffect, useRef, useState } from "react";
import cessnaModel from "../assets/images/atcCessna.glb";
import p2002Model from "../assets/images/p2002.glb";
import pMentorModel from "../assets/images/pMentor.glb";
import p2006tModel from "../assets/images/p2006t.glb";
import "@google/model-viewer";

export default function AircraftViewer() {
  const viewerRef = useRef(null);

  const fleetData = [
    {
      id: "172",
      name: "Cessna 172",
      file: cessnaModel,
    },
    {
      id: "p2002",
      name: "Tecnam P2002 JF",
      file: p2002Model,
    },
    {
      id: "pmentor",
      name: "Tecnam P-Mentor",
      file: pMentorModel,
    },
    {
      id: "p2006t",
      name: "Tecnam P2006T",
      file: p2006tModel,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [progress, setProgress] = useState(0);
  const [showProgress, setShowProgress] = useState(true);

  const handleInteraction = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }

    if (activeIndex !== index) {
      setActiveIndex(index);
      setProgress(0);
      setShowProgress(true);
    }
  };

  // Progress + load events
  useEffect(() => {
    const viewer = viewerRef.current;

    const handleProgress = (e) => {
      const value = e.detail.totalProgress * 100;
      setProgress(value);

      if (value === 100) {
        setTimeout(() => setShowProgress(false), 300);
      }
    };

    const handleLoad = () => {
      setTimeout(() => {
        viewer.interactionPrompt = "none";
      }, 5000);
    };

    if (viewer) {
      viewer.addEventListener("progress", handleProgress);
      viewer.addEventListener("load", handleLoad);
    }

    return () => {
      if (viewer) {
        viewer.removeEventListener("progress", handleProgress);
        viewer.removeEventListener("load", handleLoad);
      }
    };
  }, [activeIndex]);

  return (
    <div
      style={{
        fontFamily: "Segoe UI",
        background: "#f8f9fa",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", padding: "30px", background: "#fff" }}>
        <h2 style={{ color: "#0055a4" }}>WCC Aviation Fleet</h2>
        <p>Select an aircraft to view details and explore the 3D model.</p>
      </div>

      <div
        style={{
          display: "flex",
          maxWidth: 1200,
          margin: "0 auto",
          gap: 30,
          padding: 20,
        }}
      >
        {/* Sidebar */}
        <div style={{ width: 300 }}>
          {fleetData.map((plane, index) => (
            <div
              key={plane.id}
              style={{ marginBottom: 10, background: "#fff" }}
            >
              <button
                onClick={() => handleInteraction(index)}
                style={{
                  width: "100%",
                  padding: 15,
                  textAlign: "left",
                  border: "1px solid #e0e0e0",
                  borderLeft:
                    activeIndex === index
                      ? "4px solid #0055a4"
                      : "4px solid transparent",
                  background: activeIndex === index ? "#e6f0fa" : "#fff",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                {plane.name}
              </button>

              {expandedIndex === index && (
                <div
                  style={{ padding: 15, background: "#fafbfc", fontSize: 14 }}
                >
                  {plane.description}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Viewer */}
        <div style={{ flex: 1 }}>
          <div
            style={{ position: "relative", height: 450, background: "#fff" }}
          >
            <model-viewer
              ref={viewerRef}
              src={fleetData[activeIndex].file}
              camera-controls
              auto-rotate
              rotation-per-second="15deg"
              shadow-intensity="1.2"
              exposure="1.0"
              environment-image="neutral"
              style={{ width: "100%", height: "100%" }}
            />

            {/* Progress Bar */}
            {showProgress && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "33%",
                  height: 8,
                  background: "#ccc",
                  borderRadius: 20,
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    height: "100%",
                    background: "#0055a4",
                    borderRadius: 20,
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
