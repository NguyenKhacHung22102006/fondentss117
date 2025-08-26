import React, { Component, ChangeEvent, FormEvent } from "react";

interface IState {
  birthday: string;
  submittedBirthday: string;
}

class BirthdayForm extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      birthday: "",
      submittedBirthday: "",
    };
  }
  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ birthday: e.target.value });
  };
  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    this.setState({ submittedBirthday: this.state.birthday });
  };

  render() {
    return (
      <div style={{ margin: "20px" }}>
        <h2>
          Ngày sinh:{" "}
          {this.state.submittedBirthday
            ? this.state.submittedBirthday
            : "Chưa chọn ngày"}
        </h2>

        <form onSubmit={this.handleSubmit}>
          <label>
            Ngày sinh:{" "}
            <input
              type="date"
              value={this.state.birthday}
              onChange={this.handleChange}
            />
          </label>
          <br />
          <button type="submit" >
            Submit
          </button>
        </form>
      </div>
    );
  }
}

export default BirthdayForm;
