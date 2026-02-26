import { useEffect, useState } from "react";

export default function ClockComponent(){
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