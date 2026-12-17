import { useContext } from "react";
import MyContext from "../utile/MyContext.js";
import userContext from "../utile/userContext.js";

function TextInput({ test }) {
    const contenxt = useContext(MyContext);
    const user = useContext(userContext);
    console.log(contenxt);
    console.log(user);
    return (
        <div>
            <p>{contenxt.name} and email is {user.email}</p>
            <input type="text" placeholder="Enter task" onChange={(e) => contenxt.func(e.target.value)} />
            <p>{test}</p>
        </div>
    );
}

export default TextInput