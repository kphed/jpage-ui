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

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Stack
        spacing={3}
        sx={{
          p: (theme) => ({
            md: theme.spacing(5, 5, 0, 2),
          }),
        }}
        // {...other}
      >
        <Stack spacing={2}>
          <Label
            variant="soft"
            color="success"
            // color={inventoryType === 'in_stock' ? 'success' : 'error'}
            sx={{ textTransform: 'uppercase', mr: 'auto' }}
          >
            {/* {sentenceCase(inventoryType || '')} */}
          </Label>

          <Typography
            variant="overline"
            component="div"
            sx={{
              color: 'sale' ? 'error.main' : 'info.main',
            }}
          >
            Status
          </Typography>

          <Typography variant="h5">{name}</Typography>

          <Stack direction="row" alignItems="center" spacing={1}>
            <Rating value={5} precision={0.1} readOnly />

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              5 reviews)
            </Typography>
          </Stack>

          <Typography variant="h4">
            {true && (
              <Box
                component="span"
                sx={{ color: 'text.disabled', textDecoration: 'line-through', mr: 0.5 }}
              >
                $100
              </Box>
            )}

            {fCurrency(1)}
          </Typography>
        </Stack>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="subtitle2">Color</Typography>

          <Controller
            name="colors"
            control={control}
            render={({ field }) => (
              <ColorSinglePicker
                colors={['blue']}
                value={field.value}
                onChange={field.onChange}
                // sx={{
                //   ...(colors.length > 4 && {
                //     maxWidth: 144,
                //     justifyContent: 'flex-end',
                //   }),
                // }}
              />
            )}
          />
        </Stack>

        <Stack direction="row" justifyContent="space-between">
          <Typography variant="subtitle2" sx={{ height: 40, lineHeight: '40px', flexGrow: 1 }}>
            Size
          </Typography>

          <RHFSelect
            name="size"
            size="small"
            helperText={
              <Link underline="always" color="inherit">
                Size Chart
              </Link>
            }
            sx={{
              maxWidth: 96,
              '& .MuiFormHelperText-root': {
                mx: 0,
                mt: 1,
                textAlign: 'right',
              },
            }}
          >
            <MenuItem value="lg">Large</MenuItem>
          </RHFSelect>
        </Stack>

        <Stack direction="row" justifyContent="space-between">
          <Typography variant="subtitle2" sx={{ height: 36, lineHeight: '36px' }}>
            Quantity
          </Typography>

          <Stack spacing={1}>
            <IncrementerButton
              name="quantity"
              quantity={values.quantity}
              disabledDecrease={values.quantity <= 1}
              disabledIncrease={false}
              onIncrease={() => setValue('quantity', values.quantity + 1)}
              onDecrease={() => setValue('quantity', values.quantity - 1)}
            />

            <Typography
              variant="caption"
              component="div"
              sx={{ textAlign: 'right', color: 'text.secondary' }}
            >
              Available: Yes
            </Typography>
          </Stack>
        </Stack>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Stack direction="row" spacing={2}>
          <Button
            fullWidth
            disabled={false}
            size="large"
            color="warning"
            variant="contained"
            startIcon={<Iconify icon="ic:round-add-shopping-cart" />}
            onClick={handleAddCart}
            sx={{ whiteSpace: 'nowrap' }}
          >
            Add to Cart
          </Button>

          <Button fullWidth size="large" type="submit" variant="contained">
            Buy Now
          </Button>
        </Stack>

        <Stack direction="row" alignItems="center" justifyContent="center">
          {_socials.map((social) => (
            <IconButton key={social.name}>
              <Iconify icon={social.icon} />
            </IconButton>
          ))}
        </Stack>
      </Stack>
    </FormProvider>
  );
}
