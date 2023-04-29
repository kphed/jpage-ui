import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { alpha } from '@mui/material/styles';
import { Box, Tab, Tabs, Card, Grid, Divider, Container, Typography, Stack } from '@mui/material';
import Iconify from '../components/iconify';
import CustomBreadcrumbs from '../components/custom-breadcrumbs';
import { useSettingsContext } from '../components/settings';
import { SkeletonProductDetails } from '../components/skeleton';
import ProductDetailsSummary from './ProductDetailsSummary';
import ProductDetailsCarousel from './ProductDetailsCarousel';

const SUMMARY = [
  {
    title: '100% Original',
    description: 'Chocolate bar candy canes ice cream toffee cookie halvah.',
    icon: 'ic:round-verified',
  },
  {
    title: '10 Day Replacement',
    description: 'Marshmallow biscuit donut dragée fruitcake wafer.',
    icon: 'eva:clock-fill',
  },
  {
    title: 'Year Warranty',
    description: 'Cotton candy gingerbread cake I love sugar sweet.',
    icon: 'ic:round-verified-user',
  },
];

const EcommerceProductDetailsPage = () => {
  const { themeStretch } = useSettingsContext();
  const [isLoading, setIsLoading] = useState(false);
  const [product, setProduct]: any = useState({
    name: '',
    image: '',
    description: '',
    attributes: [],
  });

  const { collectionAddress, tokenId } = useParams();

  console.log(product);

  useEffect(() => {
    if (!product.name) {
      (async () => {
        try {
          const response = await fetch(
            `http://localhost:3001/token/1/${collectionAddress}/${tokenId}`
          );

          const { metadata } = await response.json();

          setProduct(metadata);
        } catch (err) {
          console.error(err);
        }
      })();
    }
  }, [product, setProduct, collectionAddress, tokenId]);

  const [currentTab, setCurrentTab] = useState('description');

  const TABS = [
    {
      value: 'description',
      label: 'description',
      component: null,
      // component: product ? <Markdown children={product?.description} /> : null,
    },
    {
      value: 'reviews',
      label: `Reviews ('')`,
      // label: `Reviews (${product ? product.reviews.length : ''})`,
      component: null,
      // component: product ? <ProductDetailsReview product={product} /> : null,
    },
  ];

  return (
    <Container maxWidth={themeStretch ? false : 'lg'}>
      <CustomBreadcrumbs
        heading="Product Details"
        links={[
          { name: 'Dashboard', href: '' },
          {
            name: 'E-Commerce',
            href: '',
          },
          {
            name: 'Shop',
            href: '',
          },
          { name: product?.name },
        ]}
      />

      {product && (
        <>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6} lg={7}>
              <ProductDetailsCarousel image={product.image} />
            </Grid>

            <Grid item xs={12} md={6} lg={5}>
              <ProductDetailsSummary
                name={product.name}
                description={product.description}
                attributes={product.attributes}
              />
            </Grid>
          </Grid>

          {/* <Box
            gap={5}
            display="grid"
            gridTemplateColumns={{
              xs: 'repeat(1, 1fr)',
              md: 'repeat(3, 1fr)',
            }}
            sx={{ my: 10 }}
          >
            {SUMMARY.map((item) => (
              <Box key={item.title} sx={{ textAlign: 'center' }}>
                <Stack
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    width: 64,
                    height: 64,
                    mx: 'auto',
                    borderRadius: '50%',
                    color: 'primary.main',
                    bgcolor: (theme) => `${alpha(theme.palette.primary.main, 0.08)}`,
                  }}
                >
                  <Iconify icon={item.icon} width={36} />
                </Stack>

                <Typography variant="h6" sx={{ mb: 1, mt: 3 }}>
                  {item.title}
                </Typography>

                <Typography sx={{ color: 'text.secondary' }}>{item.description}</Typography>
              </Box>
            ))}
          </Box>

          <Card>
            <Tabs
              value={currentTab}
              onChange={(event, newValue) => setCurrentTab(newValue)}
              sx={{ px: 3, bgcolor: 'background.neutral' }}
            >
              {TABS.map((tab) => (
                <Tab key={tab.value} value={tab.value} label={tab.label} />
              ))}
            </Tabs>

            <Divider />

            {TABS.map(
              (tab) =>
                tab.value === currentTab && (
                  <Box
                    key={tab.value}
                    sx={{
                      ...(currentTab === 'description' && {
                        p: 3,
                      }),
                    }}
                  >
                    {tab.component}
                  </Box>
                )
            )}
          </Card> */}
        </>
      )}

      {isLoading && <SkeletonProductDetails />}
    </Container>
  );
};

export default EcommerceProductDetailsPage;
