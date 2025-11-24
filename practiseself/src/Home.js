import { BrowserRouter, Route, Routes } from "react-router-dom";
import ApiTest from "./ApiTest";
import FormTest from "./Formtest";
import RefTest from "./RefTest";
import Menu from "./Menu";

export default function Home() {
  return (
    <div className="Home">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Menu />}>
            <Route
              path="/api"
              element={<ApiTest textInProp=" this is id from home" id="7" />}
            />
            <Route path="/formtest" element={<FormTest />} />
            <Route path="/reftest" element={<RefTest />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
