import { useState, type JSX } from "react"
import HomePage from "./HomePage";
import ProfilePage from "./ProfilePage";

export default function NavigationSystem():JSX.Element {
    const [route, setRoute] = useState<string>("");

    return (<>
        <button onClick={() => setRoute(() => "Home")}>Home Page</button>
        <button onClick={() => setRoute(() => "Profile")}>Profile Page</button>

        {route === "Home" && <HomePage/>}
        {route === "Profile" && <ProfilePage/>}
    </>
    )
}