import Token from '@mui/icons-material/Token';
import { PATH_DASHBOARD } from '../../routes/paths';

const navConfig = [
  {
    subheader: 'Main',
    items: [
      { title: 'Mint', path: PATH_DASHBOARD.mint, icon: <Token /> },
    ],
  },
];

export default navConfig;
