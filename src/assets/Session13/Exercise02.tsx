import React, { Component } from "react";

interface Exercises02State {
    id : number;
  name: string;
  dateOfBirth?: string;
  address: string;
}

class Exercises02 extends Component<{}, Exercises02State> {
  constructor(props: {}) {
    super(props);
    this.state = {
        id: 1, 
      name: "Nguyễn Khắc Hưng",
      dateOfBirth:"20/12/2023",
        address: "Thanh Xuân, Hà Nội",
    };
  }

  render() {
    return (
      <div>
        <h2>Thông tin cá nhân</h2>
        <p>ID : {this.state.id}</p>
        <p>Họ và Tên : {this.state.name}</p>
        <p>Ngày sinh : {this.state.dateOfBirth}</p>
        <p>Địa chỉ : {this.state.address}</p>

      </div>
    );
  }
}

export default Exercises02;