console.log("Hello ")
import React from "react";
import ReactDOM from "react-dom/client";
import {App} from "./App";

const root = ReactDOM.createRoot(document.querySelector("#root"));

root.render(<App />);


// function App() {
  // const eleves = [
  //   { name: "Massinissa", grade: "4eme" },
  //   { name: "Arnaud", grade: "3eme" },
  //   { name: "Cléo", grade: "3eme" },
  //   { name: "Louis", grade: "6eme" },
  // ];
  // return (
  //   <div>
  //     <ul>
  //       {eleves.map(eleve => <li> <h1>{eleve.name}</h1>
  //       {eleve.grade}</li>)}
  

  //     </ul>
  //   </div>

  // )

// }