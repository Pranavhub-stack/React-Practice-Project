// import React from "react";
// import Cd1 from "./cd1";
// import Cd2 from "./cd2";
// import Cd3 from "./cd3";

// const App = () =>{
//   return <>
//       <h1 className="Apph1">Our Products</h1>
//       <Cd1/>
//       <Cd2/>
//       <Cd3/>
//       </>
// }
  

// export default App

import React from "react";
import Cd1 from "./cd1";
import Cd2 from "./cd2";
import Cd3 from "./cd3";
import "./App.css";

const App = () => {
  return (
    <>
      <h1 className="Apph1">Our Products</h1>

      <div id="MainCard">
        <Cd1 />
        <Cd2 />
        <Cd3 />
      </div>
    </>
  );
};

export default App;