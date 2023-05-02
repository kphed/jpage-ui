import { memo } from 'react';
import { alpha, styled } from '@mui/material/styles';
import { Box } from '@mui/material';

export const StyledLabel: any = memo(
  styled(Box)(({ theme, ownerState }: any) => {
    const colorStyle: any = {
      color: theme.palette[ownerState.color].light,
      backgroundColor: alpha(theme.palette[ownerState.color].main, 0.16),
    };

    return {
      height: 24,
      minWidth: 22,
      lineHeight: 0,
      borderRadius: 6,
      cursor: 'default',
      alignItems: 'center',
      whiteSpace: 'nowrap',
      display: 'inline-flex',
      justifyContent: 'center',
      textTransform: 'capitalize',
      padding: theme.spacing(0, 1),
      fontSize: theme.typography.pxToRem(12),
      fontFamily: theme.typography.fontFamily,
      fontWeight: theme.typography.fontWeightBold,
      ...colorStyle,
    };
  })
);
