"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation,Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import vaishakImage from "@/../public/images/testimonials/vaishak.jpeg";
import risuvanImage from "@/../public/images/testimonials/risuvan.jpeg";
import ghoshImage from "@/../public/images/testimonials/ghosh.jpeg";
import amithImage from "@/../public/images/testimonials/amith.jpeg";
import milanImage from "@/../public/images/testimonials/milan.jpeg";

export default function OurTestimonials() {
  const testimonials = [
    {
      text: `“In trading I was a slow learner, but there are a lot of staff at DGO to help you. At anytime you can get answers and explanation.”`,
      name: "Vaishak",
      profession: "DWT Student",
      image: vaishakImage,
    },
    {
      text: `“I always had a lot of doubts and questions. But mentors always were very supportive and explain very simply.”`,
      name: "Risuvan",
      profession: "GAAN IM Student",
      image: risuvanImage,
    },
    {
      text: `“I was a complete beginner in trading, but mentors showed great patience and were always there for help.”`,
      name: "Ghosh P",
      profession: "MBT Student",
      image: ghoshImage,
    },
    {
      text: `“Whenever I got stuck somewhere during trading I always get support from DGO. They have a lot of talented staff there.”`,
      name: "Amith Suresh",
      profession: "DSLP Student",
      image: amithImage,
    },
    {
      text: `“I had no idea about trading before. But when I joined DGO they helped me learn easily. Mentors are very helping too.”`,
      name: "Milan Prasi",
      profession: "MBT Student",
      image: milanImage,
    },
  ];

  return (
    <div className="our-testimonials bg-section dark-section">
      <div className="container">
        <div className="section-row">
          <div className="section-title section-title-center">
            <h3>Our Testimonials</h3>
            <h2 style={{ fontWeight: 600 }}>Our Students Say About Us</h2>
          </div>
        </div>

        <Swiper
          modules={[Navigation,Autoplay]}
          navigation={{
            nextEl: ".testimonial-button-next",
            prevEl: ".testimonial-button-prev",
          }}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}

          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className=""
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="testimonial-item">
                <div className="testimonial-quote">
                  <img src="/images/testimonial-quote.svg" alt="" />
                </div>
                <div className="testimonial-content">
                  <p>{t.text}</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-image">
                    <Image
                      placeholder="blur"
                      src={t.image}
                      alt={t.name}
                      width={60}
                      height={60}
                    />
                  </div>
                  <div className="author-content">
                    <h3>{t.name}</h3>
                    <p>{t.profession}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="testimonial-btn">
          <div className="testimonial-button-prev"></div>
          <div className="testimonial-button-next"></div>
        </div>
      </div>
    </div>
  );
}
