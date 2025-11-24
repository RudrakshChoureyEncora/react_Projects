import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Menu from "./Menu";
import Propspage from "./Propspage";
import Propspagetwo from "./Propspagetwo";
import Propspagethree from "./Propspagethree";
import Propspagevalidation from "./Propspagevalidation";

function App() {
  var age = 17;
  var name = "Rudraksh";

  var myStyle = {
    fontSize: 100,
    color: "#FF0000",
  };
  console.log(`${name} is the name...`);

  const student = {
    firstName: "ram",
    lastName: null,
    class: 10,
  }; //Object type
  console.log(student.firstName);
  console.log(typeof student);

  var mydate = new Date("28-Jun-2024");
  console.log(
    `${mydate.getDay()}...${mydate.getMonth()}...${mydate.getFullYear()}`
  );
  return (
    <div className="App">
      <div>
        <h1>Your age is ….{age}</h1>
        <h1>{age >= 18 ? "Eligible to Vote…!" : "Not Eligible to Vote…"}</h1>
        <h1 style={myStyle}>{name}</h1>
        <h1>
          {student.firstName} of class {student.class}
        </h1>
        <h1>
          Day:{mydate.getDay()} Month:{mydate.getMonth()} Year:
          {mydate.getFullYear()}
        </h1>

        {/* //------------------------------------Lab 1----------------------------------------- */}
        <Router>
          <Routes>
            <Route path="/" element={<Menu />}>
              <Route index element={<Home />} />
              <Route path="home" element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<Services />} />
              <Route
                path="propspage"
                element={<Propspage myattribute="my attribute value" />}
              />
              <Route
                path="propspagetwo"
                element={
                  <Propspagetwo
                    propArray={["a", "b", "c", "d", "e"]}
                    propBool={false}
                    propFunc={(x) => x * 2}
                    propNumber={999}
                    propString="Hello World!"
                  />
                }
              />
              <Route
                path="propspagethree"
                element={
                  <Propspagethree
                    propArray={["a", "b", "c", "d", "e"]}
                    propBool={true}
                    // propFunc={2}
                    propNumber={"z"}
                    propString={4}
                  />
                }
              />

              <Route
                path="propspagevalidation1"
                element={<Propspagevalidation myattribute="encora in route" />}
              />
              <Route
                path="propspagevalidation2"
                element={
                  <Propspagevalidation myattribute="not encora in route" />
                }
              />
            </Route>
          </Routes>
        </Router>
      </div>
      <Propspagevalidation myattribute="not encora outside route" />
      <Propspage myattribute="my attribute value" />
      <div></div>
    </div>
  );
}

export default App;
