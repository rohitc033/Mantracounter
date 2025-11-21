import { useState } from "react";

function ColourPicker(){
    const [color, selectColor] = useState("#FFFFFF");
    function handelColorChange(event){
        selectColor(event.target.value)
    }
    return (
  <div className="Color-picker-container">
    <h1>Color Picker</h1>
    <div className="color-display" style={{backgroundColor: color}}></div>
    <p>Select color: {color}</p>
    <label>select a color</label>
    <input type="color" value={color} onChange={handelColorChange}/>
  </div>
  
    );

}
export default ColourPicker;