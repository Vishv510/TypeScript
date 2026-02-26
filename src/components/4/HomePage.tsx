import type { ReactNode } from "react";
import useDocumentTitle from "./Hooks/useDocumentTitle";

export default function HomePage(): ReactNode {
    const documentTitle = useDocumentTitle('Home');

    return (<div>
        <p>{documentTitle}</p>
        <p>Home Page</p>
    </div>)
}