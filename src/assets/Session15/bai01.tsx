import React, { Component, ChangeEvent, FormEvent } from "react";
interface IState {
  email: string;
}
class EmailForm extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      email: "",
    };
  }
  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: e.target.value });
  };
  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Email người dùng nhập:", this.state.email);
    alert("Email: " + this.state.email);
  };

  render() {
    return (
      <div style={{ margin: "20px" }}>
        <h2>Nhập Email</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="email"
            placeholder="Nhập email..."
            value={this.state.email}
            onChange={this.handleChange}
            required
          />
          <button type="submit" >Submit</button>
        </form>
      </div>
    );
  }
}

export default EmailForm;
