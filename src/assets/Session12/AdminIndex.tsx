import React from "react";

const Header: React.FC = () => {
  const headerStyle: React.CSSProperties = {
    backgroundColor: "#d3d7df",
    padding: "10px",
    textAlign: "center",
  };
  return <header style={headerStyle}>Header</header>;
};

const Sidebar: React.FC = () => {
  const sidebarStyle: React.CSSProperties = {
    backgroundColor: "#1a3185",
    color: "white",
    padding: "20px",
    width: "200px",
    minHeight: "calc(100px - 100px)", 
    textAlign: "center",
  };

  return (
    <aside style={sidebarStyle}>
      <h3>Menu</h3>
    </aside>
  );
};

const Main: React.FC = () => {
  const mainStyle: React.CSSProperties = {
    flex: 1,
    padding: "20px",
    textAlign: "center",
  };
  return <main style={mainStyle}>Main</main>;
};

const Footer: React.FC = () => {
  const footerStyle: React.CSSProperties = {
    backgroundColor: "#d3d7df",
    padding: "10px",
    textAlign: "center",
  };
  return <footer style={footerStyle}>Footer</footer>;
};

const AdminIndex: React.FC = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar />
        <Main />
      </div>
      <Footer />
    </div>
  );
};

export default AdminIndex;
