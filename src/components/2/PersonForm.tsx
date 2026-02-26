import { useState, type ChangeEvent } from "react";

type PersonDetails = {
    firstName: string,
    lastName: string,
    email: string
}

export default function PersonForm(): React.ReactNode{
    const [person, setPerson] = useState<PersonDetails>({ firstName: 'Barbara', lastName: 'Hepworth', email: 'bhepworth@react.com' });

    function handleChange(e : ChangeEvent<HTMLInputElement>):void{
        setPerson({
            ...person,
            [e.target.name]: e.target.value
        })
    }

    return (<div>
        <span>First Name: </span>
        <input type="text" name="firstName" onChange={handleChange} value={person.firstName}/><br />
        <span>Last Name: </span>
        <input type="text" name="lastName" onChange={handleChange} value={person.lastName}/><br />
        <span>Email: </span>
        <input type="text" name="email" onChange={handleChange} value={person.email}/>

        <h3>Current State: </h3>
        <p>{JSON.stringify(person)}</p>
    </div>)
}