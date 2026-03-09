import React, { useState } from "react";
import CardFront from "./components/CardFront";
import CardInside from "./components/CardInside";
import "./App.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="scene" onClick={() => setIsOpen((o) => !o)}>
      {/* Click hint — only one shows at a time */}
      <div className="click-hint">
        <span>{isOpen ? "✦ click to close ✦" : "✦ click to open ✦"}</span>
      </div>

      <div className={`card-wrapper ${isOpen ? "card-open" : ""}`}>
        {/* FRONT COVER — visible when closed */}
        <div className="card-face card-front">
          <CardFront />
        </div>

        {/* INSIDE — visible when opened */}
        <div className="card-face card-inside">
          <CardInside />
        </div>
      </div>
    </div>
  );
}

export default App;
