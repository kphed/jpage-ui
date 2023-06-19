import { memo } from 'react';
import { alpha, styled } from '@mui/material/styles';
import { Box, Card, Avatar, Divider, Typography, Stack } from '@mui/material';
import { rumasFrontPage } from 'src/contracts/constants';
import ProfileItemCardImage from './ProfileItemCardImage';
import RumasImage from '../Item/RumasImage';

const styles = {
  avatar: {
    width: 64,
    height: 64,
    zIndex: 11,
    left: 0,
    right: 0,
    bottom: -32,
    mx: 'auto',
    position: 'absolute',
    borderRadius: '50%'
  },
  name: { mt: 6, mb: 0.5 },
  id: { color: 'text.secondary', textDecoration: 'underline' },
  buttonStack: { mt: 0.25, mb: 3 },
  divider: { borderStyle: 'dashed' },
  textGrid: { py: 3 },
  text: { mb: 1, color: 'text.disabled' },
};

const StyledOverlay = styled('div')(({ theme }) => ({
  top: 0,
  left: 0,
  zIndex: 8,
  width: '100%',
  height: '100%',
  position: 'absolute',
  backgroundColor: alpha(theme.palette.grey[900], 0.64),
}));

const ProfileItemCard = ({ id, name, image, price, attributes }: any) => {
  return (
    <Card
      sx={{ textAlign: 'center' }}
      onClick={() => window.open(`/collection/${rumasFrontPage}/${id}`, '_self')}
    >
      <Box sx={{ position: 'relative' }}>
        {attributes && attributes.length ? (
          <Box sx={styles.avatar}>
            <RumasImage
              color={attributes[0].value}
              background={attributes[2].value}
              face={attributes[3].value}
              shell={attributes[4].value}
              hat={attributes[5].value}
              isAvatar
            />
          </Box>
        ) : (
          <Avatar alt={name} src={image} sx={styles.avatar} />
        )}
        <StyledOverlay />
        <ProfileItemCardImage
          src="/assets/mint/rumas_banner.png"
          alt={`${name} banner`}
          ratio="16/9"
        />
      </Box>

      <Typography variant="subtitle1" sx={styles.name}>
        {name}
      </Typography>

      <Typography variant="body2" sx={styles.id}>
        #{id}
      </Typography>

      <Stack direction="row" alignItems="center" justifyContent="center" sx={styles.buttonStack}>
        {/* {_socials.map((social) => (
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
          ))} */}
      </Stack>

      <Divider sx={styles.divider} />

      <Box display="grid" justifyContent="center" sx={styles.textGrid}>
        <div>
          <Typography variant="caption" component="div" sx={styles.text}>
            Price
          </Typography>
          <Typography variant="subtitle1">
            {price && price !== '0' ? `${price} ETH` : 'N/A'}
          </Typography>
        </div>
      </Box>
    </Card>
  );
};

export default memo(ProfileItemCard);
