import React from "react";

interface ChildrenProps {
  name: string;
}

const Children_Comp = ({ name }: ChildrenProps) => {
  return (
    <div>
      <p><b>Họ và Tên bên component Con: {name}</b></p>
    </div>
  );
};

export default Children_Comp;
