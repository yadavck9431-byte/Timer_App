import { useState, useEffect } from "react";

export default function StopWatch() {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [laps, setLaps] = useState([]);

    useEffect(() => {
        let interval;
        if (isRunning) {
            interval = setInterval(() => {
                setTime((prev) => prev + 10);
            }, 10);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    function format(ms) {
        const hours = Math.floor(ms / 3600000);
        const minutes = Math.floor((ms % 3600000) / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        const centiseconds = Math.floor((ms % 1000) / 10);

        return `${hours.toString().padStart(2, "0")}:${minutes
            .toString()
            .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${centiseconds
            .toString()
            .padStart(2, "0")}`;
    }

    function handleLap() {
        if (isRunning) {
            setLaps([...laps, time]);
        }
    }

    function handleReset() {
        setIsRunning(false);
        setTime(0);
        setLaps([]);
    }

    return (
        <div className="card">
            <h1>Stopwatch</h1>
            <div className="time">{format(time)}</div>
            <div className="buttons">
                <button
                    onClick={() => setIsRunning(true)}
                    disabled={isRunning}
                    title={isRunning ? "Already running" : "Start stopwatch"}
                >
                    Start
                </button>
                <button
                    onClick={() => setIsRunning(false)}
                    disabled={!isRunning}
                    title={!isRunning ? "Not running" : "Pause stopwatch"}
                >
                    Pause
                </button>
                <button onClick={handleLap} disabled={!isRunning} title="Record a lap">
                    Lap
                </button>
                <button onClick={handleReset} title="Reset stopwatch">
                    Reset
                </button>
            </div>
            {laps.length > 0 && (
                <div style={{ marginTop: "16px", textAlign: "left", maxHeight: "120px", overflowY: "auto" }}>
                    <p style={{ fontSize: "12px", color: "#ffb366", marginBottom: "8px" }}>
                        Laps: {laps.length}
                    </p>
                    {laps.map((lap, idx) => (
                        <div
                            key={idx}
                            style={{
                                fontSize: "12px",
                                padding: "4px 8px",
                                backgroundColor: "#0a0a0a",
                                marginBottom: "4px",
                                borderLeft: "2px solid #ff9900",
                            }}
                        >
                            Lap {idx + 1}: {format(lap)}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}