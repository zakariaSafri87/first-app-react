import TextInput from './textInput.jsx'

function TaskInput({ onTaskChange, test }) {
    return (
        <div>

            {/* <input type="text" placeholder="Enter task" onChange={(e) => onTaskChange(e.target.value)} /> */}

            
            <TextInput onTaskChange={onTaskChange} test={test} /> {/* Pass the function to child component */}
        </div>
    );
}

export default TaskInput