import React, { Component } from "react";

interface IState {
  company: string;
}

class Exercise01 extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      company: "Rikkei Academy", 
    };
  }
  changeState = () => {
    this.setState({
      company: "RikkeiSoft", 
    });
  };

  render() {
    return (
      <div>
        <h1>Company: {this.state.company}</h1>
        <button onClick={this.changeState}>Change state</button>
      </div>
    );
  }
}

export default Exercise01;
