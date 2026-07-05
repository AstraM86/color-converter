import type { ChangeEvent } from 'react';
import { useState } from 'react';
import './ColorConverter.css';

const INITIAL_HEX = '#34495e';
const INITIAL_RGB = 'rgb(52, 73, 94)';
const ERROR_COLOR = '#E53935';

interface ColorConverterProps {
  onChangeBg: (hex: string) => void;
}

export const ColorConverter = ({ onChangeBg }: ColorConverterProps) => {
  const [inputValue, setInputValue] = useState<string>(INITIAL_HEX);
  const [displayText, setDisplayText] = useState<string>(INITIAL_RGB);
  const [isError, setIsError] = useState<boolean>(false);
  
  const [lastValidHex, setLastValidHex] = useState<string>(INITIAL_HEX);
  const [lastValidRgb, setLastValidRgb] = useState<string>(INITIAL_RGB);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (value.length === 7 && value.startsWith('#')) {
      const hexRegex = /^#[0-9a-fA-F]{6}$/;

      if (hexRegex.test(value)) {
        const r = parseInt(value.slice(1, 3), 16);
        const g = parseInt(value.slice(3, 5), 16);
        const b = parseInt(value.slice(5, 7), 16);
        const rgbString = `rgb(${r}, ${g}, ${b})`;

        setDisplayText(rgbString);
        setIsError(false);
        onChangeBg(value);
        setLastValidHex(value);
        setLastValidRgb(rgbString);
      } else {
        setDisplayText('Ошибка!');
        setIsError(true);
        onChangeBg(ERROR_COLOR);
      }
    } else {
      setDisplayText(lastValidRgb);
      setIsError(false);
      onChangeBg(lastValidHex);
    }
  };

  return (
    <label className="container">
      <input
        type="text"
        className="input-field"
        value={inputValue}
        onChange={handleChange}
        maxLength={7}
        placeholder="Введите код цвета..."
      />
      <span className={`result ${isError ? 'error' : ''}`}>
        {displayText}
      </span>
    </label>
  );
};
