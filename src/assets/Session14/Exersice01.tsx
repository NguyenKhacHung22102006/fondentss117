import React, { Component } from "react";
interface IState {
    userName: string;
}

class Exersice01 extends Component <{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      userName: "Nguyễn Khắc Hưng", 
    };
}
  render() {
    return (
      <div>
        <h1>{this.state.userName} </h1>
      </div>
    );
  }
}

export default Exersice01;
