import './Bulb.css';

export default function Bulb({ color }) {
  return (
    <div className="bulb-container">
      <div className="bulb" style={{ backgroundColor: color }}></div>
      <p>Color: {color}</p>
    </div>
  );
}
