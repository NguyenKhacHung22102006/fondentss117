import React, { useState } from 'react';

function Form() {
  const [title, setTitle] = useState('');

  return (
    <div>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nhập tiêu đề"
      />
      <p>Đang nhập tiêu đề: {title}</p>
    </div>
  );
}

export default Form;
