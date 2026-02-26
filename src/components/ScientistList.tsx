import { useState } from "react"

type dataType ={
    id:number,
    name: string
}

export default function RenderList(){

    // for useState , type are declare after useState word and for array we have to put [] after type obj;
    const [data, setData] = useState<dataType[]>([
        { id: 0, name: 'Marie Curie' }, 
        { id: 1, name: 'Albert Einstein' }
    ]);

    const [cnt, setCnt] = useState<number>(3);

    function click(){
        const newData = {
            id: cnt,
            name: "new Data"
        }
        setCnt(c => c + 1);

        setData([newData,  ...data]);
    }
    return (
        <div>

            <button onClick={click}>Add scientist</button>
        <ul>
            {data.map(d => (
                <li key={d.id}>
                    {d.name}
                </li>
            ))}
        </ul>    
    </div>)
}