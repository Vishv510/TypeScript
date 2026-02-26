import React from "react";

type Todo ={
    id: number,
    text: string,
    completed: boolean
}

interface childData {
    todoData: Todo,
    onToggle: (id: number) => void,
}

function slowFunction() {
  const start = performance.now();
  while (performance.now() - start < 7) {
    console.log("");
  } 
}

function ChildTodo({todoData, onToggle}:childData): React.ReactNode {
    slowFunction(); // artificial lag
    // console.log("Render:", todoData.id);

    return (<>       
        {<input type="checkbox" checked={todoData.completed} onChange={() => onToggle(todoData.id)}/>}
        <span>{todoData.text}</span>
    </>)
}

export default React.memo(ChildTodo); // it is not render when props are not change, it is render when passing prop are change
// this concept is not work now because every todo change then this component re-render , for use Memo => we have to pass all todo lists in this component