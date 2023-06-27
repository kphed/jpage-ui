import { memo } from 'react';
import { Box } from '@mui/material';
import Image from '../../components/Image';

const styles = {
  container: {
    position: 'relative',
  },
  imageContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '100%',
  },
};

const RumasImage = ({
  color,
  background,
  face,
  shell,
  hat,
  isAvatar,
}: {
  color: string;
  background: string;
  face: string;
  shell: string;
  hat: string;
  isAvatar: boolean;
}) => {
  const formatImageName = (imageName: string) => imageName.replaceAll(' ', '_');
  const imageBackground = formatImageName(background);
  const imageFace = formatImageName(face);
  const imageShell =
    color === 'None' ? formatImageName(shell) : `${formatImageName(shell)}_${color}`;
  const imageHat = formatImageName(hat);

  return (
    <Box sx={styles.container}>
      <Image
        alt="Collection item"
        src={`/assets/rumas/backgrounds/${imageBackground}.png`}
        ratio="1/1"
        {...(isAvatar ? { style: { borderRadius: '50%' } } : {})}
      />
      <Box sx={styles.imageContainer}>
        <Image alt="Collection item" src={`/assets/rumas/faces/${imageFace}.png`} ratio="1/1" />
      </Box>
      <Box sx={styles.imageContainer}>
        <Image alt="Collection item" src={`/assets/rumas/shells/${imageShell}.png`} ratio="1/1" />
      </Box>
      <Box sx={styles.imageContainer}>
        <Image alt="Collection item" src={`/assets/rumas/hats/${imageHat}.png`} ratio="1/1" />
      </Box>
    </Box>
  );
};

export default memo(RumasImage);
