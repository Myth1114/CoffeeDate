import { useState } from "react";
import FloatingHearts from "./Components/FloatingHearts";
import FloatingKitty from "./Components/FloatingKitty";
import Success from "./Components/Success";
import Landing from "./Components/Landing";
import Question from "./Components/Question";
import TimePicker from "./Components/TimePicker";
import FoodSelector from "./Components/FoodSelector";
import Confirmation from "./Components/Confirmation";
import HeartCursor from "./Components/HeartCursor";
import PhoneForm from "./Components/PhoneForm";
import "./App.css";
function App() {
  const [step, setStep] = useState(1);

  const [dateData, setDateData] = useState({
    name: "",
    phone: "",
    time: "",
    foods: [],
  });

  return (
    <div className="app">
      <HeartCursor />
      <FloatingHearts />
      <FloatingKitty />
      {step === 1 && <Landing next={() => setStep(2)} />}

      {step === 2 && <Question next={() => setStep(3)} />}

      {step === 3 && (
        <TimePicker
          next={() => setStep(4)}
          dateData={dateData}
          setDateData={setDateData}
        />
      )}

      {step === 4 && (
        <FoodSelector
          next={() => setStep(5)}
          dateData={dateData}
          setDateData={setDateData}
        />
      )}

      {step === 5 && (
        <PhoneForm
          next={() => setStep(6)}
          dateData={dateData}
          setDateData={setDateData}
        />
      )}

      {step === 6 && (
        <Confirmation dateData={dateData} next={() => setStep(7)} />
      )}

      {step === 7 && <Success />}
    </div>
  );
}

export default App;
