import { motion } from "framer-motion";
import Kitty from "./Kitty";

const times = [
  "10:00 AM",
  "12:00 PM",
  "2:00 PM",
  "4:00 PM",
  "6:00 PM",
  "8:00 PM",
];

export default function TimePicker({ next, dateData, setDateData }) {
  const selectTime = (time) => {
    setDateData({
      ...dateData,
      time,
    });

    next();
  };

  return (
    <motion.div
      className="card"
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
    >
      <Kitty />
      <h2>When should we meet? ☕</h2>

      <div className="timeGrid">
        {times.map((time) => (
          <button
            key={time}
            className="timeBtn"
            onClick={() => selectTime(time)}
          >
            {time}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
