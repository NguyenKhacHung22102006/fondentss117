import React from "react";
interface User {
  firstName: string;
  lastName: string;
}
function formatName(user: User): string {
  return user.firstName + " " + user.lastName;
}
interface FormatNameProps {
  user: User;
}
const FormatName: React.FC<FormatNameProps> = ({ user }) => {
  return (
    <div>
      <p>Họ và tên: {formatName(user)}</p>
    </div>
  );
};
const Demo: React.FC = () => {
  const user: User = {
    firstName: "Nguyễn",
    lastName: "Văn A",
  };

  return (
    <div>
      <FormatName user={user} />
    </div>
  );
};

export default Demo;
