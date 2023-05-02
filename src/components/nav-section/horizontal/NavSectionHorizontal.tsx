import { memo } from 'react';
import { Stack } from '@mui/material';
import { hideScrollbarY } from '../../../utils/cssStyles';
import NavList from './NavList';

const Items = memo(({ items }: any) => (
  <>
    {items.map((list: any) => (
      <NavList key={list.title + list.path} data={list} depth={1} hasChild={!!list.children} />
    ))}
  </>
));

const NavSectionHorizontal = ({ data, sx, ...other }: any) => (
  <Stack
    direction="row"
    spacing={1}
    sx={{
      mx: 'auto',
      ...hideScrollbarY,
      ...sx,
    }}
    {...other}
  >
    {data.map((group: any) => (
      <Items key={group.subheader} items={group.items} />
    ))}
  </Stack>
);

export default memo(NavSectionHorizontal);
