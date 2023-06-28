import { memo, useState, useEffect } from 'react';
import { TextField } from '@mui/material';

const parseInputValue = (inputValue: string, initialValue: string) => {
  const parsedInputValue = parseFloat(inputValue);

  return Number.isNaN(parsedInputValue) ? initialValue : parsedInputValue;
};

const FloatInput = ({ selected, disabled, label, initialValue, onClick, onBlur }: any) => {
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (!selected && inputValue !== '') {
      setInputValue('');
    }
  }, [selected, inputValue, initialValue]);

  return (
    <TextField
      disabled={disabled}
      type="number"
      label={label}
      value={inputValue}
      onClick={onClick}
      onChange={(e: any) => {
        onClick();
        setInputValue(e.target.value);
      }}
      onBlur={() =>
        selected ? onBlur(parseInputValue(inputValue, initialValue)) : setInputValue('')
      }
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
