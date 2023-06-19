import { memo } from 'react';
import Image from '../../components/Image';

const RumasImage = ({ color, background, face, shell, hat, isAvatar }: any) => {
  const imageBackground = background.replaceAll(' ', '_');
  const imageFace = face.replaceAll(' ', '_');
  const imageShell = color === 'None' ? shell : `${shell}_${color}`;
  const imageHat = hat.replaceAll(' ', '_');

  return (
    <div
      style={{
        position: 'relative',
        ...(isAvatar ? { borderRadius: '50%' } : {}),
      }}
    >
      <Image
        alt="Collection item"
        src={`/assets/rumas/backgrounds/${imageBackground}.png`}
        ratio="1/1"
        {...(isAvatar ? { style: { borderRadius: '50%' } } : {})}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100%',
        }}
      >
        <Image alt="Collection item" src={`/assets/rumas/faces/${imageFace}.png`} ratio="1/1" />
      </div>
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100%',
        }}
      >
        <Image alt="Collection item" src={`/assets/rumas/shells/${imageShell}.png`} ratio="1/1" />
      </div>
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100%',
        }}
      >
        <Image alt="Collection item" src={`/assets/rumas/hats/${imageHat}.png`} ratio="1/1" />
      </div>
    </div>
  );
};

export default memo(RumasImage);
