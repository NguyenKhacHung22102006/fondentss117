import React from "react";

const students = [
  {
    id: 1,
    code: "SV001",
    name: "Nguyễn Văn A",
    dob: "21/12/2023",
    email: "nva@gmail.com",
    status: "Đang hoạt động",
  },
  {
    id: 2,
    code: "SV002",
    name: "Nguyễn Thị B",
    dob: "21/11/2022",
    email: "ntb@gmail.com",
    status: "Ngừng hoạt động",
  },
];

const App: React.FC = () => {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Quản lý sinh viên</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          margin: "15px 0",
        }}
      >
        <button
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "8px 14px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Thêm mới sinh viên
        </button>

        <div style={{ display: "flex", gap: "10px" }}>
          <select style={{ padding: "6px" }}>
            <option>Sắp xếp theo tuổi</option>
            <option>Tăng dần</option>
            <option>Giảm dần</option>
          </select>
          <input
            type="text"
            placeholder="Tìm kiếm từ khóa theo tên hoặc email"
            style={{ padding: "6px", width: "250px" }}
          />
        </div>
      </div>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginBottom: "20px",
        }}
      >
        <thead>
          <tr style={{ background: "#f9fafb", textAlign: "left" }}>
            <th style={thStyle}>STT</th>
            <th style={thStyle}>Mã sinh viên</th>
            <th style={thStyle}>Tên sinh viên</th>
            <th style={thStyle}>Ngày sinh</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Trạng thái</th>
            <th style={thStyle}>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, index) => (
            <tr key={s.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
              <td style={tdStyle}>{index + 1}</td>
              <td style={tdStyle}>{s.code}</td>
              <td style={tdStyle}>{s.name}</td>
              <td style={tdStyle}>{s.dob}</td>
              <td style={tdStyle}>{s.email}</td>
              <td style={tdStyle}>
                <span
                  style={{
                    background:
                      s.status === "Đang hoạt động" ? "#d1fae5" : "#fee2e2",
                    color: s.status === "Đang hoạt động" ? "#065f46" : "#991b1b",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    fontSize: "13px",
                  }}
                >
                  {s.status}
                </span>
              </td>
              <td style={tdStyle}>
                <button style={btnStyle("#e0e7ff", "#3730a3")}>Chặn</button>
                <button style={btnStyle("#fef3c7", "#92400e")}>Sửa</button>
                <button style={btnStyle("#fee2e2", "#b91c1c")}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ display: "flex", justifyContent: "center", gap: "6px" }}>
        <button style={pageBtn}>&lt;</button>
        <button style={{ ...pageBtn, background: "#2563eb", color: "white" }}>
          1
        </button>
        <button style={pageBtn}>2</button>
        <button style={pageBtn}>3</button>
        <button style={pageBtn}>4</button>
        <button style={pageBtn}>&gt;</button>
      </div>
    </div>
  );
};

const thStyle: React.CSSProperties = {
  padding: "10px",
  fontWeight: "bold",
  borderBottom: "2px solid #e5e7eb",
};

const tdStyle: React.CSSProperties = {
  padding: "10px",
  fontSize: "14px",
};

const btnStyle = (bg: string, color: string): React.CSSProperties => ({
  background: bg,
  color: color,
  border: "none",
  padding: "5px 10px",
  marginRight: "5px",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "13px",
});

const pageBtn: React.CSSProperties = {
  border: "1px solid #d1d5db",
  background: "white",
  padding: "6px 10px",
  borderRadius: "50%",
  cursor: "pointer",
};

export default App;
