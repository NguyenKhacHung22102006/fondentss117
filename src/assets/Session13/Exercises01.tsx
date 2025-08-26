import React, { Component } from "react";

interface Exercises01State {
  name: string;
}

class Exercises01 extends Component<{}, Exercises01State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "Nguyễn Khắc Hưng",
    };
  }

  render() {
    return (
      <div>
        <p><strong>Họ và Tên : {this.state.name}</strong></p>
      </div>
    );
  }
}

export default Exercises01;
