import useDocumentTitle from "./Hooks/DocumentTitle";

export default function ProfilePage() {
    const documentTitle = useDocumentTitle('User Profile');

    return (<div>
        <p>{documentTitle}</p>
        <p>Profile Page</p>
    </div>)
}