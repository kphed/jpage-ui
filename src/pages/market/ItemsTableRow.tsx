import { memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Stack, Checkbox, TableRow, TableCell, Typography, Box } from '@mui/material';
import { selectId, unselectId } from '../../redux/slices/market';
import Label from '../../components/label';
import RumasImage from '../collection-item/RumasImage';

const styles = {
  avatarContainer: {
    width: 40,
    height: 40,
  },
};

const Row = ({ id, attributes, price }: any) => {
  const dispatch = useDispatch();
  const { selectedIds } = useSelector((state: any) => state.profile);
  const rowSelected = selectedIds[id] !== undefined;
  const onSelectRow = () =>
    rowSelected ? dispatch(unselectId(id)) : dispatch(selectId({ id, price }));
  const color = attributes[0].value;
  const background = attributes[2].value;
  const face = attributes[3].value;
  const shell = attributes[4].value;
  const hat = attributes[5].value;

  return (
    <TableRow hover selected={rowSelected}>
      <TableCell padding="checkbox">
        <Checkbox checked={rowSelected} onClick={onSelectRow} />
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
      <TableCell align="left">
        <Label variant="soft" color="primary" sx={{ textTransform: 'capitalize' }}>
          {price} ETH
        </Label>
      </TableCell>
    </TableRow>
  );
};

export default memo(Row);
