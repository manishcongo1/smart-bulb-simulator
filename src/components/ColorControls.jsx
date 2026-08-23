import './ColorControls.css';

export default function ColorControls({ color, setColor }) {
  return (
    <div className="controls">
      <div className="control-group">
        <label>Pick a Color:</label>
        <input 
          type="color" 
          value={color} 
          onChange={(e) => setColor(e.target.value)}
        />
      </div>
      
      <div className="presets">
        <button onClick={() => setColor('#FF6B6B')}>🔴 Red</button>
        <button onClick={() => setColor('#4ECDC4')}>🟦 Blue</button>
        <button onClick={() => setColor('#FFE66D')}>🟨 Yellow</button>
        <button onClick={() => setColor('#95E1D3')}>🟩 Green</button>
      </div>
    </div>
  );
}
