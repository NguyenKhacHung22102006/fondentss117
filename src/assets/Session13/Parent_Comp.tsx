import React, { Component } from "react";
import Children_Comp from "./Children_Comp";

interface ParentState {
  name: string;
}

class Parent_Comp extends Component<{}, ParentState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "Nguyễn Văn Hưng",
    };
  }

  render() {
    return (
      <div >
        <p><b>Họ và Tên bên component Cha : {this.state.name}</b></p>
        <Children_Comp name={this.state.name} />
      </div>
    );
  }
}

export default Parent_Comp;