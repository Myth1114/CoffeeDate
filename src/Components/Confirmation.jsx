import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import Confetti from "react-confetti";
import Kitty from "./Kitty";

export default function Confirmation({ dateData, next }) {
  const [loading, setLoading] = useState(false);

  const [showConfetti, setShowConfetti] = useState(false);

  const submitDate = async () => {
    setLoading(true);

    try {
      await emailjs.send(
        "service_coed9od",

        "template_a61bw99",

        {
          name: dateData.name,
          phone: dateData.phone,
          time: dateData.time,
          foods: dateData.foods.join(", "),
        },

        "CZZtjZYqE-SZErJTY"
      );

      setShowConfetti(true);

      setTimeout(() => {
        next();
      }, 2500);
    } catch (err) {
      console.log(err);

      alert("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <>
      {showConfetti && <Confetti />}

      <motion.div className="card" initial={{ y: 100 }} animate={{ y: 0 }}>
        <Kitty />
        <h2>Our Coffee Date ☕💕</h2>

        <div
          style={{
            marginTop: "30px",
            textAlign: "left",
          }}
        >
          <p>
            <strong>Time:</strong> {dateData.time}
          </p>

          <br />

          <p>
            <strong>Food:</strong>
          </p>

          <ul>
            {dateData.foods.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <button
          className="yesBtn"
          style={{
            marginTop: "30px",
          }}
          onClick={submitDate}
        >
          {loading ? "Sending..." : "Confirm Date ❤️"}
        </button>
      </motion.div>
    </>
  );
}
