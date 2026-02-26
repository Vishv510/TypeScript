import { createContext } from "react";

interface Task {
    id: number,
    text: string,
    done: boolean
}

type Action = {type: "added";id:number, text: string} | { type: "changed"; id: number; text: string; done: boolean} | {type: "deleted"; id: number} | {type: "toggle"; id: number}

export const TaskContext = createContext<Task[]>([]); // for State context
export const TasksDispatchContext = createContext<React.Dispatch<Action>>(() => {}); // for reducer function
