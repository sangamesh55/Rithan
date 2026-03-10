import { useEffect, useState } from "react";

export default function App() {

  const Counter = ({ end, suffix = "" }) => {
    
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const duration = 8000;
      const stepTime = 20;
      const increment = end / (duration / stepTime);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCount(Math.floor(start));
      }, stepTime);

      return () => clearInterval(timer);
    }, [end]);

    return (
      <h1>
        {count}
        {suffix}
      </h1>
    );
  };

  return (
    <>
      <div id="stats">
        <div id="box5">
          <Counter end={500} suffix="+" />
          <p>HAPPY CLIENTS</p>
        </div>

        <div id="box5">
          <Counter end={300} suffix="+"/>
          <p>PROJECTS COMPLETED</p>
        </div>

        <div id="box5">
          <Counter end={7} suffix="+"/>
          <p>YEARS OF EXPERIENCE </p>
        </div>

        <div id="box5">
          <Counter end={5} suffix="+" />
          <p>CITIES</p>
        </div>
      </div>


    </>
  );
}

