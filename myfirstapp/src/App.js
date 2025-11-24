import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Body from "./Body";

class App extends React.Component {
  render() {
    var name = "Rudraksh using class";
    return (
      <div>
        <h1>{name}</h1>
        <Header></Header>
        <Body></Body>
        <Footer></Footer>
      </div>
    );
  }
}
export default App;
