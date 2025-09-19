import { useState } from "react"
export default function Batsman() {
const[runs, setRuns] = useState(0)

    const add = () => {
        alert("It's a six!!!")
    }

    const handleSingles = () => {
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }
    const handleSix = () => {
        const updatedRuns = runs + 6;
        setRuns(updatedRuns);
    }
    const handleFour = () => {
        const updatedRuns = runs + 4;
        setRuns(updatedRuns);
    }
    return(
        <div>
            <h3>PLAYER: Bangladeshi</h3>
            <h2>Score: {runs}</h2>
            {
                runs > 50 && <p>Your Score: 50+</p>
            }
            {
                <button onClick={add}>Run</button>

            }

            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleSix}>Six</button>
            <button onClick={handleFour}>Four</button>
        </div>
    )
}