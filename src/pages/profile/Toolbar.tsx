import { memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Stack, Button } from '@mui/material';
import Iconify from '../../components/Iconify';
import Select from './toolbar/Select';
import ListButton from './toolbar/ListButton';
import EditButton from './toolbar/EditButton';
import CancelButton from './toolbar/CancelButton';
import { batchActions, views, setView } from '../../redux/slices/profile';

const styles = {
  activeButton: { backgroundColor: 'rgba(145, 158, 171,0.2)' },
  activeButtonIcon: { color: '#FFF' },
  inactiveButtonIcon: { color: '#919eab' },
};

const activeButtonProps: any = { color: 'inherit', variant: 'contained', sx: styles.activeButton };

const getButton = (action: string, props: any) => {
  switch (action) {
    case batchActions.LIST:
      return <ListButton {...props} />;
    case batchActions.EDIT:
      return <EditButton {...props} />;
    case batchActions.CANCEL:
      return <CancelButton {...props} />;
    default:
      return null;
  }
};

const Toolbar = ({ refetch }: any) => {
  const dispatch = useDispatch();
  const { batchAction, view, selectedIds } = useSelector((state: any) => state.profile);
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
      {isListView ? (
        <Stack
          style={{ display: 'flex', width: '100%' }}
          direction="row"
          justifyContent="flex-end"
          spacing={1}
        >
          <Select />
          {getButton(batchAction, {
            ids: Object.keys(selectedIds),
            prices: Object.values(selectedIds),
            refetch,
          })}
        </Stack>
      ) : null}
    </Box>
  );
};

export default memo(Toolbar);
