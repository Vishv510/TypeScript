import type { JSX } from "react"

interface prop {
    name: string,
    isPacked: boolean
}

export default function ConditionalRend({name, isPacked}: prop): JSX.Element {
    const fg:boolean = isPacked
    return (<div>
        <p>2<sup>nd</sup> point:</p>
        {(fg=== true) ? `✔ ${name}` : `${name}`}
        <br />
        <p>3<sup>th</sup> point:</p>
        {(fg=== true) ? <del >`✔ ${name}`</del> : `${name}`}
    </div>)
}