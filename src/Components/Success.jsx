import { motion } from "framer-motion";

export default function Success() {
  return (
    <motion.div className="card" initial={{ scale: 0 }} animate={{ scale: 1 }}>
      <motion.div
        animate={{
          rotate: [-10, 10, -10],
        }}
        transition={{
          repeat: Infinity,
          duration: 1,
        }}
      >
        🐱💕
      </motion.div>

      <h1
        style={{
          marginTop: "20px",
        }}
      >
        Date Confirmed!
      </h1>

      <p
        style={{
          marginTop: "15px",
        }}
      >
        Can't wait to see you ☕❤️
      </p>
    </motion.div>
  );
}
