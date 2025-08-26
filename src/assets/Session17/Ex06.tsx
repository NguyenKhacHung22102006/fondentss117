import React, { useState } from 'react';

function CounText() {
  const [text, setText] = useState('');

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div>       
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Nhập văn bản vào đây"
      />
      <p>Số ký tự: {text.length}</p>    
    </div>
  );
}

export default CounText;