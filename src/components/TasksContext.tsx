import React, { createContext, useContext, useReducer, type ReactNode } from "react";

interface Task {
    id: number,
    text: string,
    done: boolean
}

type Action = {type: "added";id:number, text: string} | { type: "changed"; id: number; text: string; done: boolean} | {type: "deleted"; id: number} | {type: "toggle"; id: number}

export const TaskContext = createContext<Task[]>([]); // for State context
export const TasksDispatchContext = createContext<React.Dispatch<Action>>(() => {}); // for reducer function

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

const initialTasks = [
  { id: 1, text: 'Learn React', done: false },
  { id: 2, text: 'Build a project', done: false },
]

export default function TasksProvider ({children} :{children: ReactNode}) {
    const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);


    return (
        <TaskContext.Provider value={tasks}>
            <TasksDispatchContext.Provider  value={dispatch}>
                {children}
            </TasksDispatchContext.Provider>
        </TaskContext.Provider>
    )
}

export function useTasks(): Task[]{
    return useContext(TaskContext);
}

export function useTasksDispatch(): React.Dispatch<Action> {
    return useContext(TasksDispatchContext);
}