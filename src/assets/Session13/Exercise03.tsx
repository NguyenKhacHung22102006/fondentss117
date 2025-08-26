import React, { Component } from "react";

interface User {
  id: number;
  name: string;
  address: string;
}

interface Exercise03State {
  users: User[];
}

class Exercise03 extends Component<{}, Exercise03State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      users: [
        { id: 1, name: "Nguyễn Văn A", address: "Thái Bình" },
        { id: 2, name: "Trần Văn B", address: "Hà Nội" },
        { id: 3, name: "Lê Thị C", address: "Hải Phòng" },
      ],
    };
  }

    render() {
    return (
      <div>
        <table border={1} cellPadding={10} cellSpacing={0}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên</th>
              <th>Địa chỉ</th>
            </tr>
          </thead>
          <tbody>
            {this.state.users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

}

export default Exercise03;
