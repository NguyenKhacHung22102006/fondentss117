import React from "react";

class Notification extends React.Component {
  componentDidMount() {
    console.log("Component đã được mount!");
  }

  render() {
    return <h2>Notification Component</h2>;
  }
}

export default Notification;
