import ColorLens from '@mui/icons-material/ColorLens';
import Token from '@mui/icons-material/Token';
import { PATH_DASHBOARD } from '../../routes/paths';

const navConfig = [
  {
    subheader: 'Main',
    items: [
      { title: 'Collections', path: PATH_DASHBOARD.collections, icon: <ColorLens /> },
      { title: 'Mint', path: PATH_DASHBOARD.mint, icon: <Token /> },
    ],
  },
];

export default navConfig;
