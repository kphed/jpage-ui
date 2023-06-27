import { useState } from 'react';
import {
  Stack,
  Avatar,
  Checkbox,
  TableRow,
  MenuItem,
  TableCell,
  IconButton,
  Typography,
} from '@mui/material';
import Label from '../label';
import Iconify from '../Iconify';
import MenuPopover from '../menu-popover';

export default function UserTableRow({ row, selected, onEditRow, onSelectRow, onDeleteRow }: any) {
  const { id, collection, price, imageUrl, status } = row;
  const [, setOpenConfirm] = useState(false);
  const [openPopover, setOpenPopover] = useState<HTMLElement | null>(null);
  const handleOpenConfirm = () => {
    setOpenConfirm(true);
  };

  // const handleCloseConfirm = () => {
  //   setOpenConfirm(false);
  // };

  const handleOpenPopover = (event: React.MouseEvent<HTMLElement>) => {
    setOpenPopover(event.currentTarget);
  };

  const handleClosePopover = () => {
    setOpenPopover(null);
  };

  return (
    <>
      <TableRow hover selected={selected}>
        <TableCell padding="checkbox">
          <Checkbox checked={selected} onClick={onSelectRow} />
        </TableCell>
        <TableCell>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar alt={id} src={imageUrl} />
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
          <IconButton color={openPopover ? 'inherit' : 'default'} onClick={handleOpenPopover}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
      </TableRow>

      <MenuPopover
        open={openPopover}
        onClose={handleClosePopover}
        arrow="right-top"
        sx={{ width: 140 }}
      >
        <MenuItem
          onClick={() => {
            onEditRow();
            handleClosePopover();
          }}
        >
          <Iconify icon="eva:edit-fill" />
          List
        </MenuItem>
        <MenuItem
          onClick={() => {
            onEditRow();
            handleClosePopover();
          }}
        >
          <Iconify icon="eva:edit-fill" />
          Edit
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleOpenConfirm();
            handleClosePopover();
          }}
          sx={{ color: 'error.main' }}
        >
          <Iconify icon="eva:trash-2-outline" />
          Cancel
        </MenuItem>
      </MenuPopover>
    </>
  );
}
