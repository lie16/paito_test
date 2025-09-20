import { useState } from "react";

// CountDown component displays a live countdown timer.
function CountDown({ h, m, s }) {
  // State variables for hours, minutes, and seconds
  const [hours, setHour] = useState(h);
  const [menotes, setMenotes] = useState(m);
  const [seconds, setSeconds] = useState(s);

  // Set up a timer to update the countdown every second
  const timer = setTimeout(() => {
    setSeconds(seconds - 1);
    // If seconds reach 0, decrement minutes and reset seconds to 59
    if (seconds === 0) {
      setMenotes(menotes - 1);
      setSeconds(59);
    }
    // If minutes and seconds reach 0, decrement hours and reset minutes to 59
    if (menotes === 0 && seconds === 0) {
      setHour(hours - 1);
      setMenotes(59);
    }
  }, 1000);

  // If the countdown reaches 0, clear the timer
  if (hours === 0 && menotes === 0 && seconds === 0) {
    clearTimeout(timer);
  }

  return (
    <h6 className="text-white">
      {/* Display hours, minutes, and seconds with leading zeros if less than 10 */}
      {hours < 10 ? "0" + hours : hours}h :{" "}
      {menotes < 10 ? "0" + menotes : menotes}m :{" "}
      {seconds < 10 ? "0" + seconds : seconds}s
    </h6>
  );
}

export default CountDown;