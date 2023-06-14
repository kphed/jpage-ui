import { memo } from 'react';
import { Stack, Typography } from '@mui/material';
import Label from '../../components/label';

const attributes = [
  {
    trait_type: 'Blessing',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Background',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Face',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Glasses',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Hat',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Shell',
    value: 'Unrevealed',
  },
];

const styles = {
  typography: { color: 'text.secondary' },
  label: { textTransform: 'uppercase', mr: 'auto' },
};

interface Attribute {
  trait_type: string;
  value: string;
}

const Attributes = () => (
  <>
    <Typography variant="overline" sx={styles.typography}>
      ATTRIBUTES (REVEALED ON JUNE 16, 2023)
    </Typography>

    {attributes.map((attribute: Attribute) => {
      const { trait_type, value } = attribute;

      return (
        <Stack
          key={`${trait_type}: ${value}`}
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography variant="subtitle2">{trait_type}</Typography>
          <div>
            <Label variant="soft" color="warning" sx={styles.label}>
              {value || 'None'}
            </Label>
          </div>
        </Stack>
      );
    })}
  </>
);

export default memo(Attributes);
