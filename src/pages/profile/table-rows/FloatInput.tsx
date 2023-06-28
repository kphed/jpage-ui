import { memo, useState } from 'react';
import { TextField } from '@mui/material';

const parseInputValue = (inputValue: string, initialValue: string) => {
  const parsedInputValue = parseFloat(inputValue);

  return Number.isNaN(parsedInputValue) ? initialValue : parsedInputValue;
};

const FloatInput = ({ disabled, label, initialValue, onClick, onBlur }: any) => {
  const [inputValue, setInputValue] = useState(initialValue);

  return (
    <TextField
      disabled={disabled}
      type="number"
      label={label}
      value={inputValue}
      onClick={onClick}
      onChange={(e: any) => setInputValue(e.target.value)}
      onBlur={() => onBlur(parseInputValue(inputValue, initialValue))}
      sx={{ width: '200px' }}
      inputProps={{
        style: {
          height: '20px',
        },
      }}
    />
  );
};

export default memo(FloatInput);
