import { useState, useEffect} from "react";

export default function Timer(){
    const [input, setInput] = useState('')
    const [time, setTime] = useState(input);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let interval;
        if(isRunning){
            interval = setInterval(() => {
                setTime((prev) => Math.max(prev - 1, 0));
            }, 1000)
        }

        if(time === 0) {
            setIsRunning(false);
        }

        return () => clearInterval(interval);

        

        
    },[isRunning, time]);

    function startTimer(){
            if(!time){
                setTime(Number(input));
            }
            setIsRunning(true);
        }

    function formatTime(){
            const hours = Math.floor(time / 3600);
            const minutes = Math.floor((time % 3600) / 60);
            const seconds = time % 60;

            return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
        }    


    return(
        <div className="card">
            <h1>Timer</h1>
            <input 
                type="number"
                placeholder="Time in seconds"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                />
            <div className="time">{formatTime(time)}</div>
            <div className="buttons">
                <button onClick={startTimer}>Start</button>
                <button onClick={() => setIsRunning(false)}>Pause</button>
                <button onClick={() =>{
                    setIsRunning(false);
                    setTime(0);
                    setInput('');}
                }>Reset</button>
            </div>
        </div>
    )
}