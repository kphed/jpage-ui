import ColorLens from '@mui/icons-material/ColorLens';
import { PATH_DASHBOARD } from '../../routes/paths';

const navConfig = [
  {
    subheader: 'Main',
    items: [{ title: 'Collections', path: PATH_DASHBOARD.collections, icon: <ColorLens /> }],
  },
];

export default navConfig;
