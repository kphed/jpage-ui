import { forwardRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
// @mui
import { useTheme } from '@mui/material/styles';
import { Box, Link, BoxProps } from '@mui/material';

// ----------------------------------------------------------------------

export interface LogoProps extends BoxProps {
  disabledLink?: boolean;
}

const Logo = forwardRef<HTMLDivElement, LogoProps>(
  ({ disabledLink = false, sx, ...other }, ref) => {
    const theme = useTheme();

    const PRIMARY_LIGHT = theme.palette.primary.light;

    const PRIMARY_MAIN = theme.palette.primary.main;

    const PRIMARY_DARK = theme.palette.primary.dark;

    // OR using local (public folder)
    // -------------------------------------------------------
    // const logo = (
    //   <Box
    //     component="img"
    //     src="/logo/logo_single.svg" => your path
    //     sx={{ width: 40, height: 40, cursor: 'pointer', ...sx }}
    //   />
    // );

    const logo = (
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
        {/* <svg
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
              d="M362 0H150C67.16 0 0 67.16 0 150v212c0 82.84 67.16 150 150 150h212c82.84 0 150-67.16 150-150V150C512 67.16 444.84 0 362 0zm100 362c0 55.14-44.86 100-100 100H150c-55.14 0-100-44.86-100-100V150C50 94.86 94.86 50 150 50h212c55.14 0 100 44.86 100 100zm-212.24 20.21c-19.48 0-36.32-3.08-50.5-9.23-14.19-6.15-25.24-15.58-33.15-28.28-7.92-12.7-12.22-28.91-12.9-48.62l.34-1.03h55.88c1.14 16.06 4.64 26.86 10.51 32.39s13.25 8.29 22.13 8.29c5.13 0 10.05-1.14 14.78-3.42s8.63-5.95 11.71-11.02 4.61-11.71 4.61-19.91V170.47l-33.84-5.64V129.8h119.46v35.21l-25.98 5.47v130.91c0 16.75-3.25 31.16-9.74 43.24s-15.92 21.36-28.28 27.86c-12.36 6.49-27.37 9.74-45.03 9.74z"
              fill="#2065d1"
            />
          </g>
        </svg> */}
      </Box>
    );

    if (disabledLink) {
      return logo;
    }

    return (
      <Link component={RouterLink} to="/" sx={{ display: 'contents' }}>
        {logo}
      </Link>
    );
  }
);

export default Logo;
