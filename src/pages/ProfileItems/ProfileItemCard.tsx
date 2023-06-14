import { memo } from 'react';
import { alpha, styled } from '@mui/material/styles';
import { Box, Card, Avatar, Divider, Typography, Stack, IconButton } from '@mui/material';
// utils
import { fShortenNumber } from '../../utils/formatNumber';
import SvgColor from '../../components/svg-color';
import Iconify from '../Iconify';
import ProfileItemCardImage from './ProfileItemCardImage';

const _socials = [
  {
    name: 'User 1',
    color: '#00AB55',
    icon: 'mdi:home',
  },
  {
    name: 'User 2',
    color: '#00AB55',
    icon: 'mdi:home',
  },
  {
    name: 'User 3',
    color: '#00AB55',
    icon: 'mdi:home',
  },
];

const StyledOverlay = styled('div')(({ theme }) => ({
  top: 0,
  left: 0,
  zIndex: 8,
  width: '100%',
  height: '100%',
  position: 'absolute',
  backgroundColor: alpha(theme.palette.grey[900], 0.64),
}));

const ProfileItemCard = ({ id, name, image }: any) => {
  const cover = 'Cover';
  const role = 'Role';
  const avatarUrl = '/assets/mint/unrevealed.png';
  const follower = 1;
  const following = 2;
  const totalPosts = 3;

  return (
    <Card sx={{ textAlign: 'center' }}>
      <Box sx={{ position: 'relative' }}>
        <SvgColor
          src="/assets/shape_avatar.svg"
          sx={{
            width: 144,
            height: 62,
            zIndex: 10,
            left: 0,
            right: 0,
            bottom: -26,
            mx: 'auto',
            position: 'absolute',
            color: 'background.paper',
          }}
        />

        <Avatar
          alt="Alt"
          src={avatarUrl}
          sx={{
            width: 64,
            height: 64,
            zIndex: 11,
            left: 0,
            right: 0,
            bottom: -32,
            mx: 'auto',
            position: 'absolute',
          }}
        />

        <StyledOverlay />

        <ProfileItemCardImage src="/assets/mint/rumas_banner.png" alt={cover} ratio="16/9" />
      </Box>

      <Typography variant="subtitle1" sx={{ mt: 6, mb: 0.5 }}>
        {name}
      </Typography>

      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        #{id}
      </Typography>

      <Stack direction="row" alignItems="center" justifyContent="center" sx={{ mt: 1, mb: 3 }}>
        {_socials.map((social) => (
          <IconButton
            key={social.name}
            sx={{
              color: social.color,
              '&:hover': {
                bgcolor: alpha(social.color, 0.08),
              },
            }}
          >
            <Iconify icon={social.icon} />
          </IconButton>
        ))}
      </Stack>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <Box display="grid" gridTemplateColumns="repeat(3, 1fr)" sx={{ py: 3 }}>
        <div>
          <Typography variant="caption" component="div" sx={{ mb: 0.75, color: 'text.disabled' }}>
            Price
          </Typography>
          <Typography variant="subtitle1">{fShortenNumber(follower)}</Typography>
        </div>

        <div>
          <Typography variant="caption" component="div" sx={{ mb: 0.75, color: 'text.disabled' }}>
            Last Sale
          </Typography>

          <Typography variant="subtitle1">0 ETH</Typography>
        </div>

        <div>
          <Typography variant="caption" component="div" sx={{ mb: 0.75, color: 'text.disabled' }}>
            Rarity
          </Typography>
          <Typography variant="subtitle1">N/A</Typography>
        </div>
      </Box>
    </Card>
  );
};

export default memo(ProfileItemCard);
