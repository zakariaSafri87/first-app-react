import '../card.css'
import { useParams } from 'react-router-dom'
import { Navigate } from 'react-router-dom'

// Example 1 using regular props
// function Card(props) {
//     return (
//         <div className="card" data-index={props.index}>
//             <h2>{props.name}</h2>
//             <p>Age : {props.age}</p>
//             <p>City: {props.city}</p>
//             <a href="#">More Info</a>
//         </div>
//     );
// }

// Example 2: Card component using destructured props
function Card({index, name, gender, age, city, children, category, people}) {
    const { pid } = useParams()
    let person = {name, gender, age, city, category}

    if (pid) {
        person = people.find((person, personIndex) => String(personIndex + 1) === pid)
    }

    if (!person) {
        return <Navigate to="/error404" />
    }

    const fullName = person.gender === "male" ? `Mr ${person.name}` : `Mme ${person.name}`;

    return (
        <>
        {pid && <h1>{fullName}</h1> }
        <div className={`card ${pid ? 'with-fullname' : ''}`} data-index={pid || index}>
            {!pid && <h2>{fullName}</h2>}
            <p>Age : {person.age}</p>
            {pid ? <p>City: {person.city}</p> : null}
            {pid && <p>Tel: {person.tel}</p>}
            {pid && <p>Category: {person.category}</p>}
            {children}
        </div>
        </>
    );
}

export default Card;