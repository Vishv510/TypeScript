import { useReducer, type ReactNode } from "react";
import { TaskContext, TasksDispatchContext } from "./TaskContext";

interface Task {
    id: number,
    text: string,
    done: boolean
}

type Action = {type: "added";id:number, text: string} | { type: "changed"; id: number; text: string; done: boolean} | {type: "deleted"; id: number} | {type: "toggle"; id: number}


function tasksReducer(state: Task[], action: Action) {
    switch (action.type) {
        case 'added':
            return [...state, {
                id: Date.now(),
                text:action.text,
                done: false
            }]

        case "changed" :
            return state.map(task => 
                task.id === action.id ? { ...task, text: action.text, done: action.done} : task
            )

        case "deleted": 
            return state.filter(task => task.id !== action.id)

        default:
            return state;
    }
}

const initialTasks:Task[] = [
  { id: 1, text: 'Learn React', done: false },
  { id: 2, text: 'Build a project', done: false },
]

export default function TasksProvider ({children} :{children: ReactNode}): ReactNode {
    const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);


    return (
        <TaskContext.Provider value={tasks}>
            <TasksDispatchContext.Provider  value={dispatch}>
                {children}
            </TasksDispatchContext.Provider>
        </TaskContext.Provider>
    )
}
