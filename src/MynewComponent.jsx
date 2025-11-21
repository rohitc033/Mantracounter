import { useState } from "react";
// this example is for vent handling
function MynewComponent(){
    const [name, setname] = useState("Guest");
    const [num, setNumber] = useState(1);
    const [payment, setPayMethod] = useState();
    function handeleNameChange(event){
        setname(event.target.value);
    }

    function handelNumChange(event){
        setNumber(event.target.value);
    }
    function handelPayMethod(){
        setPayMethod(event.target.value);
    }
    return(
        <div>
            <input value={name}  onChange={handeleNameChange}/>
            <h1>Name: {name}</h1>
            <input value={num} onChange={handelNumChange}></input>
            <h2>Val: {num}</h2>
            <select value={payment} onChange={handelPayMethod}>

            <option> Select an Option</option>
            <option value="Visa">Visa</option>
            <option value="Master card">Master card</option>
            <option value="PayPal">PayPal</option>
            <option value="Cash">Cash</option>
            </select>
            <p>Mode selected: {payment}</p>
            
        </div>
    );

}
export default MynewComponent;