import { useState, useRef, useEffect } from 'react';
// @mui
import { alpha, useTheme, styled } from '@mui/material/styles';
import { Box } from '@mui/material';
import Image from '../components/image';

export default function ProductDetailsCarousel({ image }: any) {
  const theme = useTheme();

  //   const carousel1 = useRef<Carousel | null>(null);

  //   const carousel2 = useRef<Carousel | null>(null);

  //   const [nav1, setNav1] = useState<Carousel>();

  //   const [nav2, setNav2] = useState<Carousel>();

  //   const [currentIndex, setCurrentIndex] = useState(0);

  //   const [selectedImage, setSelectedImage] = useState<number>(-1);

  //   const imagesLightbox = product.images.map((img) => ({ src: img }));

  //   const handleOpenLightbox = (imageUrl: string) => {
  //     const imageIndex = imagesLightbox.findIndex((image) => image.src === imageUrl);
  //     setSelectedImage(imageIndex);
  //   };

  //   const handleCloseLightbox = () => {
  //     setSelectedImage(-1);
  //   };

  //   const carouselSettings1 = {
  //     dots: false,
  //     arrows: false,
  //     slidesToShow: 1,
  //     draggable: false,
  //     slidesToScroll: 1,
  //     adaptiveHeight: true,
  //     beforeChange: (current: number, next: number) => setCurrentIndex(next),
  //   };

  //   const carouselSettings2 = {
  //     dots: false,
  //     arrows: false,
  //     centerMode: true,
  //     swipeToSlide: true,
  //     focusOnSelect: true,
  //     variableWidth: true,
  //     centerPadding: '0px',
  //     slidesToShow: product.images.length > 3 ? 3 : product.images.length,
  //   };

  //   useEffect(() => {
  //     if (carousel1.current) {
  //       setNav1(carousel1.current);
  //     }
  //     if (carousel2.current) {
  //       setNav2(carousel2.current);
  //     }
  //   }, []);

  //   useEffect(() => {
  //     carousel1.current?.slickGoTo(currentIndex);
  //   }, [currentIndex]);

  //   const handlePrev = () => {
  //     carousel2.current?.slickPrev();
  //   };

  //   const handleNext = () => {
  //     carousel2.current?.slickNext();
  //   };

  //   const renderLargeImg = (
  //     <Box sx={{ mb: 3, borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
  //       <Carousel {...carouselSettings1} asNavFor={nav2} ref={carousel1}>
  //         {product.images.map((img) => (
  //           <Image
  //             key={img}
  //             alt="product"
  //             src={img}
  //             ratio="1/1"
  //             onClick={() => handleOpenLightbox(img)}
  //             sx={{ cursor: 'zoom-in' }}
  //           />
  //         ))}
  //       </Carousel>

  //       <CarouselArrowIndex
  //         index={currentIndex}
  //         total={product.images.length}
  //         onNext={handleNext}
  //         onPrevious={handlePrev}
  //       />
  //     </Box>
  //   );

  return (
    <Box
      sx={{
        '& .slick-slide': {
          float: theme.direction === 'rtl' ? 'right' : 'left',
        },
      }}
    >
      <Image
        alt="product"
        src={image}
        ratio="1/1"
        // onClick={() => handleOpenLightbox(img)}
        sx={{ cursor: 'zoom-in' }}
      />
    </Box>
  );
}
