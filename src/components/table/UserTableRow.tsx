import { useState, memo } from 'react';
import {
  Stack,
  Checkbox,
  TableRow,
  MenuItem,
  TableCell,
  IconButton,
  Typography,
  Box,
} from '@mui/material';
import Label from '../label';
import Iconify from '../Iconify';
import MenuPopover from '../menu-popover';
import RumasImage from '../../pages/collection-item/RumasImage';

const styles = {
  avatarContainer: {
    width: 40,
    height: 40,
  },
};

const UserTableRow = ({ row, selected, onSelectRow }: any) => {
  const { id, collection, price, attributes, status } = row;
  const [, setOpenConfirm] = useState(false);
  const [openPopover, setOpenPopover] = useState<HTMLElement | null>(null);
  const handleOpenConfirm = () => {
    setOpenConfirm(true);
  };

  const handleOpenPopover = (event: React.MouseEvent<HTMLElement>) => {
    setOpenPopover(event.currentTarget);
  };

  const handleClosePopover = () => {
    setOpenPopover(null);
  };
  const color = attributes[0].value;
  const background = attributes[2].value;
  const face = attributes[3].value;
  const shell = attributes[4].value;
  const hat = attributes[5].value;

  return (
    <>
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
            onSelectRow();
            handleClosePopover();
          }}
        >
          <Iconify icon="eva:edit-fill" />
          List
        </MenuItem>
        <MenuItem
          onClick={() => {
            onSelectRow();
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
};

export default memo(UserTableRow);
