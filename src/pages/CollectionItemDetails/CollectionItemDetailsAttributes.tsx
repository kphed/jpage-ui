import { memo } from 'react';
import { Stack, Typography } from '@mui/material';
import Label from '../../components/label';

const CollectionItemDetailsAttributes = ({ attributes }: any) => (
  <>
    <Typography variant="overline" sx={{ color: 'text.secondary' }}>
      ATTRIBUTES
    </Typography>

    {attributes.map(({ trait_type, value }: any) => (
      <Stack
        key={`${trait_type}: ${value}`}
        direction="row"
        alignItems="center"
        justifyContent="space-between"
      >
        <Typography variant="subtitle2">{trait_type}</Typography>
        <div>
          <Label variant="soft" color="primary" sx={{ textTransform: 'uppercase', mr: 'auto' }}>
            {value || 'None'}
          </Label>
        </div>
      </Stack>
    ))}
  </>
);

export default memo(CollectionItemDetailsAttributes);
