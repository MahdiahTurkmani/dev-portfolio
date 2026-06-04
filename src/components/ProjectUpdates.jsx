import { useState, useEffect } from "react";

function ProjectUpdates() {

  const updates = [
    "🚀 New React Project Published",
    "🔥 Portfolio Performance Improved",
    "✨ Added New UI Components",
    "📱 Mobile Version Updated",
    "⚡ Website Speed Optimized"
  ];

  const [currentUpdate, setCurrentUpdate] =
    useState(updates[0]);

  useEffect(() => {

    const interval = setInterval(() => {

      const randomIndex = Math.floor(
        Math.random() * updates.length
      );

      setCurrentUpdate(
        updates[randomIndex]
      );

    }, 15000);

    return () => clearInterval(interval);

  }, []);

  return (
    <section className="updates-section">

      <h2>Live Project Updates</h2>

      <div className="update-card">

        {currentUpdate}

      </div>

    </section>
  );
}

export default ProjectUpdates;