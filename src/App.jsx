import StopWatch from "./components/StopWatch";
import Timer from "./components/Timer";
import "./App.css";
import { useState } from "react";

export default function App(){

  const [view, setView] = useState("");

  return (
    
    <div className="app">
      <h1>Timer App</h1>

      <div className="">
        <div className="insights">
          {/* <StopWatch />
          <Timer />  */}
          <button className="toggle" onClick={() => setView("stopwatch")}>StopWatch</button>
          <button className="toggle" onClick={() => setView("timer")}>Timer</button>
        </div>
        <div className="content">
          {view ===  "stopwatch" && <StopWatch />}
          {view === "timer" && <Timer />}
        </div>
      </div>  
    </div>
  )
}