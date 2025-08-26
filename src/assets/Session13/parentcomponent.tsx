import React, { Component } from "react";
import ChildrenComponent from "./ChildrenComponent";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface ParentState {
  product: Product;
}

class ParentComponent extends Component<{}, ParentState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: "Bưởi ba roi",
        price: 12000,
        quantity: 6,
      },
    };
  }

  render() {
    return (
      <div>
        <ChildrenComponent product={this.state.product} />
      </div>
    );
  }
}

export default ParentComponent;
