
function Students(props){
    return(
          <div className="stud">
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Height: {props.height}</p>
            <p>Student:{props.isStudent ? "Yes" : "No" }</p>
          </div>
    );
}
Students.defaultProps = {
  name: "Guest",
  age: 21,
  height: "2 feet",
  isStudent: false
};

export default Students;