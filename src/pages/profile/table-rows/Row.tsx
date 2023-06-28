import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Stack, Checkbox, TableRow, TableCell, Typography, Box, Tooltip } from '@mui/material';
import {
  batchActions,
  selectId,
  unselectId,
  updateId,
  clearIds,
} from '../../../redux/slices/profile';
import Label from '../../../components/label';
import RumasImage from '../../collection-item/RumasImage';
import FloatInput from './FloatInput';

const styles = {
  avatarContainer: {
    width: 40,
    height: 40,
  },
};

const Row = ({ id, attributes, price, status, input }: any) => {
  const dispatch = useDispatch();
  const { batchAction, selectedIds } = useSelector((state: any) => state.profile);
  const isListed = status === 'listed';
  const rowDisabled =
    (batchAction === batchActions.LIST && isListed) ||
    (batchAction === batchActions.EDIT && !isListed) ||
    (batchAction === batchActions.CANCEL && !isListed);
  const rowSelected = selectedIds[id] !== undefined;
  const onSelectRow = () => (rowSelected ? dispatch(unselectId(id)) : dispatch(selectId(id)));
  const color = attributes[0].value;
  const background = attributes[2].value;
  const face = attributes[3].value;
  const shell = attributes[4].value;
  const hat = attributes[5].value;

  useEffect(() => {
    if (rowDisabled && rowSelected) {
      dispatch(clearIds());
    }
  }, [dispatch, rowDisabled, rowSelected]);

  return (
    <Tooltip
      title={rowDisabled ? `Cannot ${batchAction.toLowerCase()} Rumas #${id}` : ''}
      followCursor
    >
      <TableRow hover selected={rowSelected}>
        <TableCell padding="checkbox">
          <Checkbox disabled={rowDisabled} checked={rowSelected} onClick={onSelectRow} />
        </TableCell>
        <TableCell>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={styles.avatarContainer}>
              <RumasImage
                color={color}
                background={background}
                face={face}
                shell={shell}
                hat={hat}
                isAvatar
              />
            </Box>
            <Typography variant="subtitle2" noWrap>
              Rumas #{id}
            </Typography>
          </Stack>
        </TableCell>
        <TableCell align="left">J.Page Rumas</TableCell>
        <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
          {isListed ? `${price} ETH` : 'N/A'}
        </TableCell>
        <TableCell align="left">
          <Label
            variant="soft"
            color={isListed ? 'primary' : 'secondary'}
            sx={{ textTransform: 'capitalize' }}
          >
            {status}
          </Label>
        </TableCell>
        <TableCell align="right">
          {input || (
            <FloatInput
              disabled={rowDisabled}
              selected={rowSelected}
              label="Price (ETH)"
              initialValue={0}
              onBlur={(value: any) =>
                value ? dispatch(updateId({ id, value })) : dispatch(unselectId(id))
              }
              onClick={() => !rowSelected && dispatch(selectId(id))}
            />
          )}
        </TableCell>
      </TableRow>
    </Tooltip>
  );
};

export default memo(Row);
