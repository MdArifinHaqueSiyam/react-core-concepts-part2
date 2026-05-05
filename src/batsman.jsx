import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);

    const handleSingle = () => {
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }

    const handleSix = () => {
        const updateSix = runs + 6;
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes);
        setRuns(updateSix);
    }

    return (
        <div className="">
            <h3>Player: Bangla Batsman</h3>
            <p><small>Six: {sixes} </small></p>
            {
                runs>50 && <p>You scored: 50</p>
            }
            <h1>Score: {runs} </h1>
            <button onClick={handleSingle}>Single</button>
            <button>Fours</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}