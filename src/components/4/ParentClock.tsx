import { useState, type ReactNode } from "react";
import ClockComponent from "./Clock"

export default function ParentClock() : ReactNode{
    
    const [fg, setFg] = useState<boolean>(true);
    return (<>
        <button onClick={() => setFg(!fg)}>Clock</button>

        {fg && <ClockComponent />}
    </>)
}