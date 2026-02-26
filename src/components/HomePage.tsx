import useDocumentTitle from "./Hooks/DocumentTitle";

export default function HomePage() {
    const documentTitle = useDocumentTitle('Home');

    return (<div>
        <p>{documentTitle}</p>
        <p>Home Page</p>
    </div>)
}