import React from "react";
import CheckUseCallBack from "./performanceIMP/CheckUseCallBack";
import ParentUseCallback from "./performanceIMP/ParentUseCallback";
import CheckUseTransition from "./performanceIMP/CheckUseTransition";
function App() {
  return (
    <div className="App">
      <CheckUseTransition />
    </div>
  );
}

export default App;
