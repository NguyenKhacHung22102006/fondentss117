import React, { Component, ChangeEvent, FormEvent } from "react";

interface IState {
  gender: string;
}

class GenderForm extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      gender: "", // ban đầu chưa chọn gì
    };
  }

  // Hàm xử lý thay đổi lựa chọn
  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: e.target.value });
  };

  // Hàm xử lý submit
  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Giới tính:", this.state.gender);
    alert("Giới tính: " + this.state.gender);
  };

  render() {
    return (
      <div style={{ margin: "20px" }}>
        <h2>Chọn giới tính</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <input
              type="radio"
              name="gender"
              value="Nam"
              checked={this.state.gender === "Nam"}
              onChange={this.handleChange}
            />
            Nam
          </div>
          <div>
            <input
              type="radio"
              name="gender"
              value="Nữ"
              checked={this.state.gender === "Nữ"}
              onChange={this.handleChange}
            />
            Nữ
          </div>
          <div>
            <input
              type="radio"
              name="gender"
              value="Khác"
              checked={this.state.gender === "Khác"}
              onChange={this.handleChange}
            />
            Khác
          </div>
          <button type="submit" style={{ marginTop: "10px" }}>Submit</button>
        </form>
      </div>
    );
  }
}

export default GenderForm;
