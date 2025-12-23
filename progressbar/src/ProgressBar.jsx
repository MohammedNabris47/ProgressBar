import React, { useEffect, useState } from "react";

const ProgressBar = () => {
  const [bar, setBar] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setBar((barValue) => {
        if (barValue >= 100) {
          clearInterval(interval);
        } else {
          return Math.min(barValue + 5, 100);
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="progress-container">
      <div
        className="progressbar"
        style={{ transform: `translateX(${bar - 100}%)` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
