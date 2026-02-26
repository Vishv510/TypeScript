import { useRef } from "react";
import { useEffect } from "react";

export default function useDocumentTitle(title: string):string {
    const ref = useRef(document);
    useEffect(() => {
        ref.current.title = title;
        console.log(ref.current.title); // console current react snapshot state
    }, [title]);
    return title;
}