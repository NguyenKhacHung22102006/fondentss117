import React, { Component, ChangeEvent, FormEvent } from "react";

interface IState {
  progress: number;
  submittedProgress: number | null;
}
class ProgressForm extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      progress: 0,
      submittedProgress: null,
    };
  }
  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ progress: parseInt(e.target.value) });
  };
  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    this.setState({ submittedProgress: this.state.progress });
  };

  render() {
    return (
      <div>
        <h2>
          Tiến độ hoàn thành:{" "}
          {this.state.submittedProgress !== null
            ? `${this.state.submittedProgress}%`
            : "%"}
        </h2>

        <form onSubmit={this.handleSubmit}>
          <input
            type="range"
            min="0"
            max="100"
            value={this.state.progress}
            onChange={this.handleChange}
          />
          <br />
          <button type="submit" >
            Submit
          </button>
        </form>
      </div>
    );
  }
}

export default ProgressForm;
