import { useState } from 'react';
import { ColorConverter } from './components/ColorConverter/ColorConverter';
import './index.css';

function App() {
  const [bgColor, setBgColor] = useState('#34495e');

  return (
    <div className="app-wrapper" style={{ backgroundColor: bgColor }}>
      <ColorConverter onChangeBg={setBgColor} />
    </div>
  );
}

export default App;