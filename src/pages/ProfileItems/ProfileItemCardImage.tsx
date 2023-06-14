import { memo, forwardRef } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { Box } from '@mui/material';

const getRatio = (ratio = '1/1') =>
  ({
    '4/3': 'calc(100% / 4 * 3)',
    '3/4': 'calc(100% / 3 * 4)',
    '6/4': 'calc(100% / 6 * 4)',
    '4/6': 'calc(100% / 4 * 6)',
    '16/9': 'calc(100% / 16 * 9)',
    '9/16': 'calc(100% / 9 * 16)',
    '21/9': 'calc(100% / 21 * 9)',
    '9/21': 'calc(100% / 9 * 21)',
    '1/1': '100%',
  }[ratio]);

const styles = {
  content: { width: 1, height: 1, objectFit: 'cover' },
  ratioBox: {
    width: 1,
    lineHeight: 1,
    display: 'block',
    overflow: 'hidden',
    position: 'relative',
    '& .wrapper': {
      top: 0,
      left: 0,
      width: 1,
      height: 1,
      position: 'absolute',
      backgroundSize: 'cover !important',
    },
    // Currently, all usage of the ratio prop is with a 1/1 ratio.
    // In the future, if this changes, update to call getRatio
    pt: '100%',
  },
  box: {
    lineHeight: 1,
    display: 'block',
    overflow: 'hidden',
    position: 'relative',
    '& .wrapper': {
      width: 1,
      height: 1,
      backgroundSize: 'cover !important',
    },
  },
};

const Image = forwardRef<HTMLSpanElement, any>(
  ({ ratio, disabledEffect = false, effect = 'blur', sx, contentSx, ...other }, ref) => {
    const content = (
      <Box
        component={LazyLoadImage}
        wrapperClassName="wrapper"
        effect={disabledEffect ? undefined : effect}
        placeholderSrc={disabledEffect ? '/assets/transparent.png' : '/assets/placeholder.svg'}
        sx={{ ...styles.content, ...contentSx }}
        {...other}
      />
    );

    if (ratio) {
      return (
        <Box
          ref={ref}
          component="span"
          sx={{
            ...styles.ratioBox,
            ...sx,
            pt: getRatio(ratio),
          }}
        >
          {content}
        </Box>
      );
    }

    return (
      <Box
        ref={ref}
        component="span"
        sx={{
          ...styles.box,
          ...sx,
        }}
      >
        {content}
      </Box>
    );
  }
);

export default memo(Image);
