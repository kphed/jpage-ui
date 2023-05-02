import { memo, forwardRef } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';
import { StyledLabel } from './styles';

const iconStyle = {
  width: 16,
  height: 16,
  '& svg, img': { width: 1, height: 1, objectFit: 'cover' },
};

const Label = forwardRef<HTMLSpanElement, any>(
  ({ children, color = 'default', variant = 'soft', startIcon, endIcon, sx, ...other }, ref) => {
    const theme = useTheme();

    return (
      <StyledLabel
        ref={ref}
        component="span"
        sx={{
          ...(startIcon && { pl: 0.75 }),
          ...(endIcon && { pr: 0.75 }),
          ...sx,
        }}
        theme={theme}
        ownerState={{ color, variant }}
        {...other}
      >
        {startIcon && <Box sx={{ mr: 0.75, ...iconStyle }}> {startIcon} </Box>}
        {children}
        {endIcon && <Box sx={{ ml: 0.75, ...iconStyle }}> {endIcon} </Box>}
      </StyledLabel>
    );
  }
);

export default memo(Label);
