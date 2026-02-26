import React, { useState } from "react"

export default function RequestTracker() : React.ReactNode{
    const [pending, setPending] = useState<number>(0);

    function handleBuy():void{
        setPending(pending + 1);
        setPending(pending + 1);
        setPending(pending + 1);
        // only happen + 1 not +3
        console.log(pending);
    }

    function handleBuyUpdate(): void{
        setPending(pending => pending + 1);
        setPending(pending => pending + 1);
        setPending(pending => pending + 1);
        // add value +3
    }

    function handleSell():void {
        setPending(p => p -1);
        console.log(pending);
    }

    return (<>
        <h1>Pending value: {pending}</h1>
        <button onClick={handleBuy}>Buy old</button> <br />
        <button onClick={handleSell}>Sell</button>
        <button onClick={handleBuyUpdate}>Buy update</button>
    </>)
} 