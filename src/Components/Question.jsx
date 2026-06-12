import { useState } from "react";
import { motion } from "framer-motion";
import Kitty from "./Kitty";

export default function Question({ next }) {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const moveButton = () => {
    const x = Math.random() * 250 - 125;

    const y = Math.random() * 250 - 125;

    setPosition({ x, y });
  };

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Kitty />
      <h2>Will you go on a coffee date with me? ☕💕</h2>

      <div
        style={{
          marginTop: 40,
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          position: "relative",
          height: "150px",
        }}
      >
        <button className="yesBtn" onClick={next}>
          YES ❤️
        </button>

        <button
          onMouseEnter={moveButton}
          onClick={moveButton}
          className="noBtn"
          style={{
            transform: `translate(${position.x}px,${position.y}px)`,
          }}
        >
          NO 😿
        </button>
      </div>
    </motion.div>
  );
}
