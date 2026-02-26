import { useEffect, useState, type ReactNode } from "react";

export default function ClockComponent(): ReactNode{
    const [currentTime, setCurrentTime] = useState<Date>(new Date());

    useEffect(()=>{
        const si = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000)

        return (() => clearInterval(si))
    },[]);

    return (<div>
        {currentTime.toString()}
    </div>)
}