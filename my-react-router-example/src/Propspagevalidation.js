import "./App.css";
import PropTypes from "prop-types";

console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("PropTypes:", PropTypes);

function Propspagevalidation(props) {
  return <div>{props.myattribute}</div>;
}

Propspagevalidation.propTypes = {
  myattribute: function (props, propName, componentName) {
    console.log("called....:" + props[propName]);
    if (props[propName] === "encora") {
      return new Error(
        ` value \`${props[propName]}\` Invalid prop \`${propName}\` supplied to` +
          ` \`${componentName}\`. Validation failed.`
      );
    }
  },
};

export default Propspagevalidation;
