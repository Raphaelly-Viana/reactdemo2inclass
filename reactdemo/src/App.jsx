// import "./App.css";
// import HelloWorld from "./Components/HelloWorld";
// import DisplayPerson from "./Components/DisplayPerson";

// function App() {
//   const sayHi = () => {
//     console.log("sayHi");
//   };
//   const person = {
//     name: "Leo",
//     age: 33,
//     gender: "M",
//     height: 1.7,
//   };
//   const bool = true;
//   const isButtonEnable = false;
//   return (
//     <>
//       <City name="Newcastle">
//         <div>
//           Newcastle is a harbour city in the Australian state of New South
//           Wales.
//         </div>
//         <div>
//           <strong>Population:</strong> 322,278 (2016)
//         </div>
     
//       <HelloWorld name={"Tiago"} />
//       <DisplayPerson {...person} customFunction={sayHi} />
//       </city>
      
//       {/* <div className="componentBox"> this is a div</div>
//       <div
//         className={`thisisaStyle thisisAnotherStyle ${
//           bool ? "componentBox" : "componentBox2"
//         }`} */}
      
//         <h3
//           /* style object directly in JSX */
//           style={{
//             color: "blue",
//             textTransform: "uppercase",
//             backgroundColor: bool ? "green" : "yellow",
//           }}
//         >
//           Welcome!
//         </h3>
//         this is a div2
//       </div>
//     </>
//   );
// }

// export default App;


// import "./App.css";
// import DisplayPerson from "./Components/DisplayPerson";
// import HelloWorld from "./Components/HelloWorld";
// import FullName from "./Components/FullName";
// import City from "./Components/City";
// import ComplexComment from "./Components/ComplexComponent";
// import MoviesList from "./Components/MovieList";
// import MoodChanger from "./Components/MoodChanger";
// function App() {
//   const sayHi = () => {
//     console.log("sayHi");
//   };
//   const person = {
//     name: "Kingsley",
//     age: 28,
//     gender: "M",
//     height: 1870,
//   };
//   const comment = {
//     date: new Date(),
//     text: "I hope you enjoy learning React!",
//     author: {
//       // author is also an object
//       name: "Hello Kitty",
//       avatarUrl: "https://placekitten.com/g/64/64",
//     },
//   };
//   return (
//     <>
//     <MoodChanger></MoodChanger>
//     {/* <MoviesList></MoviesList> */}
//       {/* <ComplexComment {...comment}></ComplexComment> */}
//     </>
//   );
// }
// export default App;


// import { use, useState } from "react";
// import "./App.css";
// import FruitList from "./Components/FruitList";
// function App() {
//   const [fruits, setFruits] = useState([
//     { id: 1, name: "Apple", color: "Red" },
//     { id: 2, name: "Banana", color: "Yellow" },
//     { id: 3, name: "Orange", color: "Orange" },
//     { id: 4, name: "Grapes", color: "Purple" },
//     { id: 5, name: "Mango", color: "Green/Yellow" },
//   ]);

//   console.log
//   const reverseFruitList = () => {
//     const copiedFruit = [...fruits];
//     copiedFruit.reverse();
//     setFruits(copiedFruit);
//   }
//   return (
//     <>
//       <FruitList fruitList={fruits}></FruitList>
//       <button onClick={reverseFruitList}>Reverse</button>
//     </>
//   );
// }
// export default App;

import { use, useState } from "react";
import "./App.css";
import BirthdayTranslator from "./Components/BirthdayTranslator";
import Weather from "./Components/Weather";
import LoginForm from "./Components/LoginForm";
import ExplodingBomb from "./Components/ExplodingBomb";

function App() {
  return (
    <>
    <LoginForm></LoginForm>
    <ExplodingBomb></ExplodingBomb>
    {/* <Weather></Weather> */}
      {/* <BirthdayTranslator></BirthdayTranslator> */}
    </>
  );
}
export default App;
