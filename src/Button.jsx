function Button(){
//     const styles = {
//         backgroundColor: "hsl(100, 100%, 50%)",
//   color: "white",
//   padding: "10px, 16px",
//   border: "none",
//   borderRadius: "8px",
//   cursor: "pointer"
  
//         }
        
//     return(
//         const handleClick = ()  => console.log();
        
        
//         <button style={styles} onClick={}> Click me </button>
//     );

let count =0;
const handelClick = (name) => {
   if(count < 3){
    count++;
    console.log(`${name} you clciked me ${count} times`);
   }else{
    console.log(`${name} stop clciking me`);
    
   }
};


 
return (<button onClick={() => handelClick("Jhon")}>Click me </button>);
} 
export default Button;