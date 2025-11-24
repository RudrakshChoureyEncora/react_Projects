import { Link, Outlet } from "react-router-dom";

export default function Menu() {
  return (
    <div>
      <div>
        <Link to={"/"}>home</Link>
      </div>
      <div>
        <Link to={"/api"}>this is api link</Link>
      </div>
      <div>
        <Link to={"/reftest"}>this is ref link</Link>
      </div>
      <div>
        <Link to={"/formtest"}>this is form link</Link>
      </div>

      <div>
        <Outlet />
      </div>
    </div>
  );
}
