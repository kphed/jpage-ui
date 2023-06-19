import { memo, forwardRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Link } from '@mui/material';

const Logo = forwardRef<HTMLDivElement, any>(({ sx, ...other }, ref) => (
  <Link component={RouterLink} to="/" sx={{ display: 'contents' }} reloadDocument>
    <Box
      ref={ref}
      component="div"
      sx={{
        width: 40,
        height: 40,
        display: 'inline-flex',
        ...sx,
      }}
      {...other}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        version="1.1"
        width="42"
        height="42"
        x="0"
        y="0"
        viewBox="0 0 512 512"
      >
        <g>
          <path
            d="M256 6C117.929 6 6 117.929 6 256s111.929 250 250 250 250-111.929 250-250S394.071 6 256 6zm102.219 287.932c0 56.888-40.959 96.638-101.787 96.638-60.4 0-102.651-39.593-102.651-96.638v-10.339h72.846v6.645c0 20.093 11.86 33.034 29.805 33.034 17.081 0 28.942-12.724 28.942-33.034V121.43h72.845z"
            fill="#2065d1"
          />
        </g>
      </svg>
    </Box>
  </Link>
));

export default memo(Logo);
