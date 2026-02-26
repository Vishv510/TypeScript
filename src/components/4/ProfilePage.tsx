import type { ReactNode } from "react";
import useDocumentTitle from "./Hooks/useDocumentTitle";

export default function ProfilePage(): ReactNode{
    const documentTitle = useDocumentTitle('User Profile');

    return (<div>
        <p>{documentTitle}</p>
        <p>Profile Page</p>
    </div>)
}