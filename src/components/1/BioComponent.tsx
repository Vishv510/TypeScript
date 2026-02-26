import type { JSX } from "react"
import type React from "react"

type ThemeType = {
    backgroundColor: string,
    color: string
}

type objType = {
    name: string
    introduction: string
    theme: ThemeType
}

export default function BioComponent (): JSX.Element {
    const obj: objType = {
        name: 'Ada Lovelace', 
        introduction: 'The first computer programmer.', 
        theme: { backgroundColor: '#222', color: '#eee' }   
    }

    return <div style={obj.theme}>
        <h1>{obj.name}</h1>
        <p>{obj.introduction}</p>
    </div>
}