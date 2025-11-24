import React from "react";
import { Link, Outlet } from "react-router-dom";

function Menu() {
  return (
    <div>
      <h1>Main Navigation</h1>
      <nav>
        <ul>
          <li>
            <Link to="/services">Services</Link>
          </li>
          <li>
            <Link to="/home">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/propspage">Propspage</Link>
          </li>
          <li>
            <Link to="/propspagetwo">Propspagetwo</Link>
          </li>
          <li>
            <Link to="/propspagethree">Propspagethree</Link>
          </li>
          <li>
            <Link to="/propspagevalidation1">Propspageval1</Link>
          </li>
          <li>
            <Link to="/propspagevalidation2">Propspageval2</Link>
          </li>
        </ul>
      </nav>
      <div id="content">
        <h2>Output place...</h2>
        <table border="1">
          <tbody>
            <tr>
              <td>This is the output place</td>
              <td>
                <Outlet />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default Menu;
