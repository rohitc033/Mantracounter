import React, {useState} from 'react';
function Components(){
     const [count, setCount] = useState(0);
     
     const updateInc = () => {
        setCount(count + 1);
    }
      const updateDec = () => {
        setCount(count - 1);
    }
      const updatReset = () => {
       setCount(0);
    }
    return(
        <div> 
            <p>Count display: {count}</p>
            <button onClick={updateInc}>Inc</button>
            <button onClick={updateDec}>Dec </button>
            <button onClick={updatReset}>Reset </button>
        </div>
    );
}
export default Components