import Image from './assets/BmwLogo.png'
function Card(){
    return(
     <div className="Card">
        <img src={Image} alt="nothing" />
        <h2>bro code</h2>
        <p>I make code run</p>
     </div>
    );
}
export default Card;