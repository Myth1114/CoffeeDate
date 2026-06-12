import { useState } from "react";

export default function PhoneForm({ next, dateData, setDateData }) {
  const [phone, setPhone] = useState("");

  const handleContinue = () => {
    const cleaned = phone.replace(/\s/g, "");

    if (cleaned.length < 10) {
      alert("Please enter a valid phone number 💕");
      return;
    }

    setDateData({
      ...dateData,
      phone,
    });

    next();
  };

  return (
    <div className="card">
      <h2> One last thing... 💕</h2>

      <p>If you say yes, how should I contact you?</p>

      <div className="inputWrapper">
        <span className="inputIcon"></span>

        <input
          type="tel"
          placeholder="98XXXXXXXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="phoneInput"
        />
      </div>

      <button className="yesBtn" onClick={handleContinue}>
        Continue ❤️
      </button>
    </div>
  );
}
