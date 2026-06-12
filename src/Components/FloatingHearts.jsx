import { motion } from "framer-motion";

export default function FloatingHearts() {
  const hearts = Array.from({ length: 20 });

  return (
    <div className="HeartsContainer">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="heart"
          initial={{
            y: window.innerHeight + 100,
            x: Math.random() * (window.innerWidth - 50),
          }}
          animate={{
            y: -100,
          }}
          transition={{
            duration: 8 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
