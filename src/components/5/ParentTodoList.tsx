import {  useCallback, useMemo, useState, type ReactNode } from "react";
import { TODOS } from "./todos";
import ChildTodo from "./ChildTodo";

type Todo ={
    id: number,
    text: string,
    completed: boolean
}

interface TodoCallback{
    (id: number): void
}
export default function ParentTodos (): ReactNode {
    const [todos,setTodos]  = useState<Todo[] | []>(TODOS);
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
        setTodos(prevTodos => 
            prevTodos.map(todo => 
                todo.id === id ? { ...todo, completed: !todo.completed} : todo
            )
        )
        // after refresh ,all todos reset // for persist we have to store in localstorage
    }, []);

    const filterTodos = useMemo(() => {
        return todos.filter(todo => 
            todo.text.toLowerCase().includes(query.toLowerCase())
        )
    }, [todos, query]);

    return (<>
    <div>

        <input
            placeholder="Search (not used)"
            value={query}
            onChange={e => setQuery(e.target.value)}
        />
    </div>
        <ul>
            {filterTodos.map((todo) => 
                <li key={todo.id}>
                    <ChildTodo  todoData={todo} onToggle={onToggle}/>
                </li>
            )}
        </ul>
    </>)
}