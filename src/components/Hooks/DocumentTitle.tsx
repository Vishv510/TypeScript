import { useRef, useState } from "react";
import { useEffect } from "react";

export default function useDocumentTitle(title: string):string {
    const ref = useRef(document);
    const [documentTitle, setDocumentTitle] = useState<string>("");
    useEffect(() => {
        ref.current.title = title;
        setDocumentTitle(() => title);
        // document.title = title;
        console.log(ref.current.title); // console current react snapshot state
    }, [title]);
    return documentTitle;
}