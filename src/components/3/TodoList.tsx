import React, { useReducer, useState } from "react";

interface Todo {
    id: number,
    text: string,
    done: boolean
}

type Action = {type: "added";id:number, text: string} | { type: "changed"; id: number; text: string; done: boolean} | {type: "deleted"; id: number} | {type: "toggle"; id: number}

const INITIALTodos: Todo[] = [
    { id: 1, text: 'Learn React', done: false },
]

function reducer(state: Todo[], action: Action): Todo[]{
    switch (action.type){
        case "added":
            return [...state, {
                id: action.id,
                text: action.text,
                done: false
            }];

        case "toggle":
            return state.map(todo => todo.id === action.id ? { ...todo, done: !todo.done} : todo);

        case "changed": {
            return state.map(todo => todo.id === action.id ? { ...todo, text:action.text, done: action.done}: todo);
        }

        case "deleted": {
            return state.filter(todo => todo.id !== action.id);
        }

        default:
            return state;
    }
}


export default function TodoList() : React.ReactNode{
    const [cnt, setCnt] = useState<number>(2);
    const [todoItems, dispatch ] = useReducer(reducer, INITIALTodos); 
    const [text, setText] = useState<string>("");
    const [editId, setEditId] = useState<number | null>(null);

    function handleAdd(){
        dispatch({type: "added", id: cnt, text: text})
        setCnt(cnt => cnt + 1);
        setText('');
    }

    function handleEdit(todo:Todo) {
        setEditId(todo.id);
    }

    function handleToggle(todo:Todo){
        dispatch({type: "changed", id:todo.id, text: text, done: todo.done})
    }

    function handleDelete(id: number){
        dispatch({type:"deleted" , id});
    }

    function handleSaveEdit(todo: Todo){
        dispatch({type:"changed", id: todo.id, text: text, done: todo.done});
        setEditId(-1);
        setText('');
    }
    return (<div>
        <div>
            <input type="text" value={text} onChange={e => {
                setText(e.target.value);
            }}/>
            <button onClick={handleAdd}>Add</button>
        </div>
        
        <ul>
            {todoItems.map(todo => (
                <li key={todo.id}>
                    <input type="checkbox" checked={todo.done} onChange={() => handleToggle(todo)}/>

                    {editId === todo.id ? (
                        <>
                            <input type="text" onChange={e => setText(e.target.value)} value={text}/>
                            <button onClick={()=> handleSaveEdit(todo)}>Save </button>
                        </>
                    ) :
                        <>
                            <span>
                                {todo.text}
                            </span>
                        </>
                    }
                    {editId !== todo.id && (
                        <button onClick={() => handleEdit(todo)}>Edit</button>
                    )}
                        <button onClick={() => handleDelete(todo.id)} >Delete</button>
                </li>
            ))}
        </ul>
    </div>)
}