import { memo } from 'react';
import { Box, Card, Divider, Typography, Stack } from '@mui/material';
import { rumasFrontPage } from 'src/contracts/constants';
import ProfileItemCardImage from './ProfileItemCardImage';
import RumasAvatar from './RumasAvatar';
import StyledOverlay from './StyledOverlay';

const styles = {
  name: { mt: 6, mb: 0.5 },
  id: { color: 'text.secondary', textDecoration: 'underline' },
  buttonStack: { mt: 0.25, mb: 3 },
  divider: { borderStyle: 'dashed' },
  textGrid: { py: 3 },
  text: { mb: 1, color: 'text.disabled' },
  card: { textAlign: 'center' },
  box: { position: 'relative' },
};

const ProfileItemCard = ({
  id,
  price,
  attributes,
}: {
  id: number;
  price: `${number}`;
  attributes: { trait_type: string; value: string }[];
}) => (
  <Card
    sx={styles.card}
    onClick={() => window.open(`/collection/${rumasFrontPage}/${id}`, '_self')}
  >
    <Box sx={styles.box}>
      <RumasAvatar attributes={attributes} />
      <StyledOverlay />
      <ProfileItemCardImage src="/assets/mint/rumas_banner.png" alt="Rumas banner" ratio="16/9" />
    </Box>
    <Typography variant="subtitle1" sx={styles.name}>
      J.Page Rumas
    </Typography>
    <Typography variant="body2" sx={styles.id}>
      #{id}
    </Typography>
    <Stack direction="row" alignItems="center" justifyContent="center" sx={styles.buttonStack} />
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

export default memo(ProfileItemCard);
