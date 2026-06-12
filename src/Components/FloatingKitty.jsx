import { motion } from "framer-motion";
import kitty from "../assets/kitty.png";
const kittys = [
  { left: "10%", delay: 0 },
  { left: "30%", delay: 1 },
  { left: "60%", delay: 2 },
  { left: "80%", delay: 3 },
];

export default function FloatingKitty() {
  return (
    <>
      {kittys.map((kitty, index) => (
        <motion.div
          key={index}
          className="floating-kitty"
          style={{ left: kitty.left }}
          animate={{
            y: [0, -30, 0],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: kitty.delay,
          }}
        >
          🐱
        </motion.div>
      ))}
    </>
  );
}
