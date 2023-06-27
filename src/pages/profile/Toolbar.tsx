import { memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Stack, Button } from '@mui/material';
import Iconify from '../../components/Iconify';
import ToolbarSelect from './ToolbarSelect';
import { views, setView } from '../../redux/slices/profile';

const styles = {
  activeButton: { backgroundColor: 'rgba(145, 158, 171,0.2)' },
  activeButtonIcon: { color: '#FFF' },
  inactiveButtonIcon: { color: '#919eab' },
};

const activeButtonProps: any = { color: 'inherit', variant: 'contained', sx: styles.activeButton };

const Toolbar = () => {
  const dispatch = useDispatch();
  const { view } = useSelector((state: any) => state.profile);
  const isGridView = view === views.GRID;
  const isListView = view === views.LIST;

  return (
    <Box
      style={{ display: 'flex', height: '60px', paddingRight: '12px', marginBottom: '12px' }}
      justifyContent="flex-start"
      alignItems="center"
    >
      <Stack direction="row">
        <Button
          {...(isGridView ? activeButtonProps : {})}
          onClick={() => view !== views.GRID && dispatch(setView(views.GRID))}
        >
          <Iconify
            icon="entypo:grid"
            width={24}
            sx={isGridView ? styles.activeButtonIcon : styles.inactiveButtonIcon}
          />
        </Button>
        <Button
          {...(isListView ? activeButtonProps : {})}
          onClick={() => view !== views.LIST && dispatch(setView(views.LIST))}
        >
          <Iconify
            icon="pepicons-pop:list"
            width={24}
            sx={isListView ? styles.activeButtonIcon : styles.inactiveButtonIcon}
          />
        </Button>
      </Stack>
      {isListView ? <ToolbarSelect /> : null}
    </Box>
  );
};

export default memo(Toolbar);
