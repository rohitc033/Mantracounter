import React, {useState} from 'react';

function MyComponent(){

    const [age, setName] = useState(0);
    const [name, setNames] = useState("Guest");

    const updateName = () => {
        setName(age + 1);
    }
     const updateNames = () => {
        setNames("bob");
    }

  
    return(
        <div>
            <p>Age: {age}</p>
            <button onClick={updateName}>Increase age</button>

            <p>Name: {name}</p>
            <button onClick={updateNames}>Name is </button>

            
        </div>
    );
}
export default MyComponent;