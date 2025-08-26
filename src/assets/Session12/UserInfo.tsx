interface User {
  fullName: string;
  gender: string;
  birthDate: string;
  email: string;
  address: string;
}
const user: User = {
  fullName: "Nguyễn Văn A",
  gender: "Nam",
  birthDate: "06/03/2024",
  email: "nva@gmail.com",
  address: "Thanh Xuân, Hà Nội",
};

const UserInfo: React.FC = () => {
  return (
    <div>
      <h2>Thông tin cá nhân</h2>
      <ul>
        <li>
          <b>Họ và tên:</b> {user.fullName}
        </li>
        <li>
          <b>Giới tính:</b> {user.gender}
        </li>
        <li>
          <b>Ngày sinh:</b> {user.birthDate}
        </li>
        <li>
          <b>Email:</b> {user.email}
        </li>
        <li>
          <b>Địa chỉ:</b> {user.address}
        </li>
      </ul>
    </div>
  );
};

export default UserInfo;
