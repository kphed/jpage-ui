import { memo } from 'react';
import { Box, Avatar } from '@mui/material';
import RumasImage from '../../../pages/collection-item/RumasImage';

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
    borderRadius: '50%',
  },
};

const ItemCardAvatar = ({
  attributes,
}: {
  attributes: {
    trait_type: string;
    value: string;
  }[];
}) => {
  const color = attributes[0].value;
  const background = attributes[2].value;
  const face = attributes[3].value;
  const shell = attributes[4].value;
  const hat = attributes[5].value;

  return attributes.length ? (
    <Box sx={styles.avatar}>
      <RumasImage
        color={color}
        background={background}
        face={face}
        shell={shell}
        hat={hat}
        isAvatar
      />
    </Box>
  ) : (
    <Avatar alt="J.Page Rumas" src="/assets/mint/unrevealed.png" sx={styles.avatar} />
  );
};

export default memo(ItemCardAvatar);
