type objType = {
    name: string
    introduction: string
    theme: {
        backgroundColor: string,
        color: string
    }
}

export default function BioComponent () {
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