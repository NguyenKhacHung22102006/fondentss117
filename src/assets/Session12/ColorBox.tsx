

interface ColorBoxProps {
  color: string;
  size?: number; 
}


const ColorBox: React.FC<ColorBoxProps> = ({ color, size = 200 }) => {
  const boxStyle: React.CSSProperties = {
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: color,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontSize: "20px",
    fontWeight: "bold",
    borderRadius: "8px",
  };

  return <div style={boxStyle}>{color}</div>;
};

export default ColorBox;
