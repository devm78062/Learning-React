import { useState } from 'react';
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css';

function App() {

  let [count, setCounter] = useState({
    current: 0,
    previous: 0
  });

  const increaseCounting = () => {
    // console.log("Before clicked", count);
    if (count.current === 20) return;
    setCounter({
      current: count.current + 1,
      previous: count.current
    });
    // console.log("After clicked", count);
  };

  const decreaseCounting = () => {
    // console.log("Before clicked", count);
    if (count.current === 0) return;
    setCounter({
      current: count.current - 1,
      previous: count.current
    });
    // console.log("After clicked", count);
  };

  return (
    <>
      <h1>Simple Counter</h1>
      <div id="value">
        <h3>Previous Value: {count.previous}</h3>
        <h3>Current Value: {count.current}</h3>
      </div>
      <div id="btn">
        <button className="buttons" onClick={decreaseCounting}>Decrease Value</button>
        <button className="buttons" onClick={increaseCounting}>Increase Value</button>
      </div>
    </>
  );
}

export default App;
