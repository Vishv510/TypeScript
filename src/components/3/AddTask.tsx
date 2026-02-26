import { useState } from "react";
import { useTasksDispatch } from "./Hook/useTask";

export default function AddTask() {
    const [text, setText] = useState<string> ('');
    const dispatch = useTasksDispatch()

    function handleAdd() {
        dispatch({type: 'added', id: Date.now(), text});
        setText('');
    }

    return (
        <div>
            <input type="text" onChange={e => setText(e.target.value)} value={text} />
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}
