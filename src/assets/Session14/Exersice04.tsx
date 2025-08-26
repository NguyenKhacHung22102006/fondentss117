import React, { Component } from "react";

interface IState {
  slogan: string;
}
class Exercise04 extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      slogan: "Học code để đi làm", 
    };
  }

  changeState = () => {
    this.setState({
      slogan: "Học code sẽ thành công. Cố lên!!!", 
    });
  };

  render() {
    return (
      <div>
        <h1>Slogan: "{this.state.slogan}"</h1>
        <button onClick={this.changeState}>Change state</button>
      </div>
    );
  }
}

export default Exercise04;
