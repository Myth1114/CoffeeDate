import { motion } from "framer-motion";
import kitty from "../assets/kitty.png";

export default function Kitty() {
  return (
    <motion.img
      src={kitty}
      alt="Kitty"
      className="kittyMascot"
      animate={{
        y: [0, -15, 0],
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
      }}
    />
  );
}
