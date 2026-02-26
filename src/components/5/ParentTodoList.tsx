import {  useCallback, useState } from "react";
import { todos } from "./todos";
import ChildTodo from "./ChildTodo";

type Todo ={
    id: number,
    text: string,
    completed: boolean
}

interface TodoCallback{
    (id: number): void
}
export default function ParentTodos () {
    const [Todos,setTodos] = useState<Todo[] | []>(todos);
    const [query, setQuery] = useState(""); 

    // without call back
    // function onToggle(id) {
    //     setTodos(prev => 
    //         prev.map(t => 
    //             t.id === id ? { ...t, completed: !t.completed} : t
    //         )
    //     )
    // }


    const onToggle = useCallback<TodoCallback>((id:number) => {
        setTodos(prev => 
            prev.map<Todo>(t => 
                t.id === id ? { ...t, completed: !t.completed} : t
            )
        )
    }, []);

    return (<>
    <div>

        <input
            placeholder="Search (not used)"
            value={query}
            onChange={e => setQuery(e.target.value)}
        />
    </div>
        <ul>
            {Todos.map((todo) => 
                <li key={todo.id}>
                    <ChildTodo  todoData={todo} onToggle={onToggle}/>
                </li>
            )}
        </ul>
    </>)
}