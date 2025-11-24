import PropTypes from "prop-types";
export default function Propspagethree(props) {
  const defaultProps = {
    propArray: [1, 2, 3, 4, 5],
    propBool: true,
    propFunc: (e) => e,
    propNumber: 1,
    propString: "HaarisInfotech...",
    propObject: {
      objectName1: "objectValue1",
      objectName2: "objectValue2",
      objectName3: "objectValue3",
    },
  };
  const mergedProps = { ...defaultProps, ...props };
  return (
    <div>
      <h3>Array: [{mergedProps.propArray.join(", ")}]</h3>
      <h3>Bool: {mergedProps.propBool ? "True..." : "False..."}</h3>
      <h3>Number: {mergedProps.propNumber}</h3>
      <h3>String: {mergedProps.propString}</h3>
      <h3>Object: {mergedProps.propObject.objectName1}</h3>
      <h3>Object: {mergedProps.propObject.objectName2}</h3>
      <h3>Object: {mergedProps.propObject.objectName3}</h3>
      <h3>Func: {mergedProps.propFunc(3)}</h3>
    </div>
  );
}
Propspagethree.propTypes = {
  propArray: PropTypes.array,
  propBool: PropTypes.bool,
  propFunc: PropTypes.number,
  propNumber: PropTypes.number,
  propString: PropTypes.string,
  propObject: PropTypes.object,
};
