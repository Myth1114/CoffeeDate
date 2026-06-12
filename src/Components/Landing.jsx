import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import Kitty from "./Kitty";
export default function Landing({ next }) {
  return (
    <motion.div className="card" initial={{ scale: 0 }} animate={{ scale: 1 }}>
      <Kitty />
      <h2>
        <Typewriter
          words={[
            "There's something I've wanted to ask...",
            "I hope this makes you smile...",
            "Just one tiny question...",
          ]}
          loop={false}
          cursor
        />
      </h2>

      <button className="yesBtn" onClick={next}>
        Continue 💖
      </button>
    </motion.div>
  );
}
