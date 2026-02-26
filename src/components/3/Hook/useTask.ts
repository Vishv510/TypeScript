import { useContext } from "react";
import { TaskContext, TasksDispatchContext } from "../context/TaskContext";

interface Task {
    id: number,
    text: string,
    done: boolean
}

type Action = {type: "added";id:number, text: string} | { type: "changed"; id: number; text: string; done: boolean} | {type: "deleted"; id: number} | {type: "toggle"; id: number}

export function useTasks(): Task[]{
    return useContext(TaskContext);
}

export function useTasksDispatch(): React.Dispatch<Action> {
    return useContext(TasksDispatchContext);
}