import { useEffect } from 'react';
import { sentenceCase } from 'change-case';
import { useNavigate } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import {
  Box,
  Link,
  Stack,
  Button,
  Rating,
  Divider,
  MenuItem,
  Typography,
  IconButton,
} from '@mui/material';
import { fShortenNumber, fCurrency } from '../utils/formatNumber';
import { ICheckoutCartItem } from '../@types/product';
import { _socials } from '../_mock/arrays';
import Label from '../components/label';
import Iconify from '../components/iconify';
import { IncrementerButton } from '../components/custom-input';
import { ColorSinglePicker } from '../components/color-utils';
import FormProvider, { RHFSelect } from '../components/hook-form';
import Image from '../components/image';
// import blurLogo from '/assets/logos/blur-logo.png';
// import openseaLogo from '/assets/logos/opensea-logo.png';

interface FormValuesProps extends Omit<ICheckoutCartItem, 'colors'> {
  colors: string;
}

export default function ProductDetailsSummary({ name, description, attributes }: any) {
  const navigate = useNavigate();

  // const {
  //   id,
  //   name,
  //   sizes,
  //   price,
  //   cover,
  //   status,
  //   colors,
  //   available,
  //   priceSale,
  //   totalRating,
  //   totalReview,
  //   inventoryType,
  // } = product;

  // const alreadyProduct = cart.map((item: any) => item.id).includes(id);

  // const isMaxQuantity =
  //   cart.filter((item: any) => item.id === id).map((item: any) => item.quantity)[0] >= available;

  // const defaultValues = {
  //   id,
  //   name,
  //   cover,
  //   available,
  //   price,
  //   colors: colors[0],
  //   size: sizes[4],
  //   quantity: available < 1 ? 0 : 1,
  // };

  const methods = useForm<any>({});

  const { reset, watch, control, setValue, handleSubmit } = methods;

  const values = watch();

  // useEffect(() => {
  //   if (product) {
  //     reset(defaultValues);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [product]);

  const onSubmit = async (data: FormValuesProps) => {
    // try {
    //   if (!alreadyProduct) {
    //     onAddCart({
    //       ...data,
    //       colors: [values.colors],
    //       subtotal: data.price * data.quantity,
    //     });
    //   }
    //   onGotoStep(0);
    //   navigate('');
    // } catch (error) {
    //   console.error(error);
    // }
  };

  const handleAddCart = async () => {
    // try {
    //   onAddCart({
    //     ...values,
    //     colors: [values.colors],
    //     subtotal: values.price * values.quantity,
    //   });
    // } catch (error) {
    //   console.error(error);
    // }
  };

  console.log('attributes', attributes);

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Stack
        spacing={3}
        sx={{
          p: (theme) => ({
            md: theme.spacing(0, 5, 0, 2),
          }),
        }}
      >
        <Stack spacing={2}>
          <Stack>
            <Typography variant="h3">{name}</Typography>
            <Typography variant="caption" component="div" sx={{ color: 'text.secondary' }}>
              Owned by 0x1234...5678
            </Typography>
          </Stack>

          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{
              paddingTop: '8px',
              paddingBottom: '8px',
            }}
          >
            <Image
              alt="Opensea Logo"
              src="/assets/logos/jpage-logo.png"
              sx={{ height: '24px', width: '24px' }}
            />
            <Image
              alt="Opensea Logo"
              src="/assets/logos/opensea-logo.png"
              sx={{ height: '24px', width: '24px', opacity: 0.25 }}
            />
            <Image
              alt="Blur Logo"
              src="/assets/logos/blur-logo.png"
              sx={{ height: '24px', width: '24px', opacity: 0.25 }}
            />
          </Stack>

          <Stack direction="row" alignItems="center" spacing={0.5}>
            <Typography variant="h5">Price: 1.00 ETH</Typography>
          </Stack>
        </Stack>
        <Stack direction="row" spacing={2}>
          <Button
            fullWidth
            disabled={false}
            size="large"
            color="warning"
            variant="contained"
            onClick={handleAddCart}
            sx={{ whiteSpace: 'nowrap' }}
          >
            Offer
          </Button>

          <Button fullWidth size="large" type="submit" variant="contained">
            Buy
          </Button>
        </Stack>

        <Divider sx={{ borderStyle: 'dashed' }} />
        <Typography variant="overline" sx={{ color: 'text.secondary' }}>
          DESCRIPTION
        </Typography>
        <Typography paragraph>{description}</Typography>
        <Divider sx={{ borderStyle: 'dashed' }} />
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
                {value}
              </Label>
            </div>
          </Stack>
        ))}
      </Stack>
    </FormProvider>
  );
}
