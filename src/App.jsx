import { useState } from 'react';
import Bulb from './components/Bulb';
import ColorControls from './components/ColorControls';
import './App.css';

export default function App() {
  const [color, setColor] = useState('#FF6B6B');

  return (
    <div className="container">
      <h1>Smart Bulb Simulator 💡</h1>
      <Bulb color={color} />
      <ColorControls color={color} setColor={setColor} />
    </div>
  );
}
