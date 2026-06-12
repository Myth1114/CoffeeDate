import { useState } from "react";
import { motion } from "framer-motion";
import Kitty from "./Kitty";

const foodItems = [
  "☕ Coffee",
  "🍰 Cheesecake",
  "🍕 Pizza",
  "🍟 Fries",
  "🍦 Ice Cream",
  "🧋 Bubble Tea",
  "🍜 Ramen",
  "🥞 Pancakes",
];

export default function FoodSelector({ next, dateData, setDateData }) {
  const [selected, setSelected] = useState([]);

  const toggleFood = (food) => {
    if (selected.includes(food)) {
      setSelected(selected.filter((f) => f !== food));
    } else {
      setSelected([...selected, food]);
    }
  };

  const continueNext = () => {
    setDateData({
      ...dateData,
      foods: selected,
    });

    next();
  };

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Kitty />
      <h2>What should we eat? 💕</h2>

      <div className="foodGrid">
        {foodItems.map((food) => (
          <button
            key={food}
            onClick={() => toggleFood(food)}
            className={
              selected.includes(food) ? "foodBtn activeFood" : "foodBtn"
            }
          >
            {food}
          </button>
        ))}
      </div>

      <button
        className="yesBtn"
        style={{ marginTop: "25px" }}
        onClick={continueNext}
      >
        Continue ❤️
      </button>
    </motion.div>
  );
}
