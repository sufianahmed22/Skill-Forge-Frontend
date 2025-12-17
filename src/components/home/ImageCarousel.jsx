// components/home/ImageCarousel.jsx
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Example data: replace with your actual image URLs and links
const slides = [
  {
    img: '/new-img/crypto.jpg',
    link: 'https://example.com/crypto1',
  },
  {
    img: '/new-img/crypto.jpg',
    link: 'https://example.com/crypto2',
  },
  {
    img: '/new-img/crypto.jpg',
    link: 'https://example.com/crypto3',
  },
  {
    img: '/new-img/crypto.jpg',
    link: 'https://example.com/fiat1',
  },
  {
    img: '/new-img/crypto.jpg',
    link: 'https://example.com/fiat2',
  },
];


const ImageCarousel = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-12">
      <Swiper
        modules={[ Pagination, Autoplay]}
       
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <a href={slide.link} target="_blank" rel="noopener noreferrer">
            <img
  src={slide.img}
  alt={`Slide ${index + 1}`}
  className="w-full h-95 md:h-64 object-cover rounded-2xl border border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:scale-105 transition-transform duration-300"
/>

            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ImageCarousel;
