import React, { Component, ChangeEvent, FormEvent } from "react";

interface IState {
  color: string;
  submittedColor: string;
}

class ColorForm extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      color: "#000000",     
      submittedColor: "",
    };
  }
  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ color: e.target.value });
  };
  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    this.setState({ submittedColor: this.state.color });
  };

  render() {
    return (
      <div style={{ margin: "20px" }}>
        <h2>
          Color:{" "}
          {this.state.submittedColor
            ? this.state.submittedColor
            : "Chưa chọn màu"}
        </h2>

        <form onSubmit={this.handleSubmit}>
          <label>
            Màu sắc:{" "}
            <input
              type="color"
              value={this.state.color}
              onChange={this.handleChange}
            />
          </label>
          <br />
          <button type="submit">
            Submit
          </button>
        </form>
      </div>
    );
  }
}

export default ColorForm;
