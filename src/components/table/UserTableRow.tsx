import { memo } from 'react';
import { useDispatch } from 'react-redux';
import { Stack, Checkbox, TableRow, TableCell, Typography, Box, TextField } from '@mui/material';
import { updateId } from '../../redux/slices/profile';
import Label from '../label';
import RumasImage from '../../pages/collection-item/RumasImage';

const styles = {
  avatarContainer: {
    width: 40,
    height: 40,
  },
};

const UserTableRow = ({ row, rowValue, selected, onSelectRow }: any) => {
  const dispatch = useDispatch();
  const { id, collection, price, attributes, status } = row;
  const color = attributes[0].value;
  const background = attributes[2].value;
  const face = attributes[3].value;
  const shell = attributes[4].value;
  const hat = attributes[5].value;

  return (
    <TableRow hover selected={selected}>
      <TableCell padding="checkbox">
        <Checkbox checked={selected} onClick={onSelectRow} />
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

      <TableCell align="left">{collection}</TableCell>

      <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
        {price ? `${price} ETH` : 'N/A'}
      </TableCell>

      <TableCell align="left">
        <Label
          variant="soft"
          color={(status === 'banned' && 'error') || 'success'}
          sx={{ textTransform: 'capitalize' }}
        >
          {status}
        </Label>
      </TableCell>

      <TableCell align="right">
        <TextField
          sx={{ width: '200px' }}
          label="Price (ETH)"
          value={selected ? rowValue : ''}
          onChange={(e) => {
            dispatch(updateId({ id, value: parseFloat(e.target.value) }));
          }}
          onClick={() => (!selected ? dispatch(updateId({ id, value: 0 })) : null)}
          type="number"
          inputProps={{
            style: {
              height: '20px',
            },
          }}
        />
      </TableCell>
    </TableRow>
  );
};

export default memo(UserTableRow);
