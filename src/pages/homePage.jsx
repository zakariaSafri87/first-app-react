import Card from "../component/Card.jsx";
import {Link} from 'react-router-dom'

function HomePage({ people }) {

    const title = "People List";

    return (
        <>
            <h1>{title}</h1>

            <div className="card-container">
                {people.map((person, index) => (
                // Example 2: Using destructured props in Card component
                // <Card
                //   key={index}
                //   index={index + 1}
                //   name={person.name}
                //   age={person.age}
                //   city={person.city}
                // />

                // Example 2 using children in Card component
                <Card key={index} index={index + 1}  name={person.name}  gender={person.gender} age={person.age} city={person.city} people={people} category={person.category} >
                    <p><Link to={`/people/${index + 1}`}>More Info</Link></p>
                </Card>
                ))}
            </div>
        </>
    );
}

export default HomePage;