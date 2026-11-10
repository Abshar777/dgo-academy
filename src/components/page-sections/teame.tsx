"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import m1Image from "@/../public/images/team/m1.png";
import m2Image from "@/../public/images/team/m2.png";
import m3Image from "@/../public/images/team/m3.png";
import m4Image from "@/../public/images/team/m4.png";
import m5Image from "@/../public/images/team/m5.png";
import m6Image from "@/../public/images/team/m6.png";
import m7Image from "@/../public/images/team/m7.png";
import m8Image from "@/../public/images/team/m8.png";
import m9Image from "@/../public/images/team/m9.png";
import m10Image from "@/../public/images/team/m10.png";
import m11Image from "@/../public/images/team/m11.png";
import m12Image from "@/../public/images/team/m12.png";
import m13Image from "@/../public/images/team/m13.png";
import m14Image from "@/../public/images/team/m14.png";


// * Mujeeb Rahman
// (Head of Block chain)
// * Raghav Selvaraj
// (Chief Technical Strategist, DGO Gan analyst)
// * Midlaj Mohammed
// (Chief Technical Analyst, DGO charted Financial Analyst)
// * Moiz Zuhaib
// (Chief Trading Psychology Expert)
// * Sneha M
// (Commodity Market Strategist)
// * Amjad Ahammed
// (Equity Trading Professional)


// * Libin Paul
// (Forex Trader, Mentor)
// * Muhammed Jazeel 
// (Forext Trader, Mentor)
// * Abdul Haleem
// (Forex Trader, Mentor)
// * Arya Krishnan
// (Forex Trader, Mentor)
// * Aghil George Varghese
// (Forex Trader, Mentor)


export default function OurTeam() {
  const teamMembers = [
    {
      name: "Raghav Selvaraj",
      image: m6Image,
      desc: `Chief Technical Strategist, DGO Gan analyst`,
    },
    {
      name: "Mujeeb Rahman",
      image: m8Image,
      desc: `Head of Block chain`,
    },
   
    {
      name: "Midlaj Mohammed",
      image: m7Image,
      desc: `Chief Technical Analyst, DGO charted Financial Analyst`,
    },
    {
      name: "Amjad Ahamad",
      image: m10Image,
      desc: `Equity Trading Professional`,
    },
       
    // {
    //   name: "Sneha M",
    //   image: m9Image,
    //   desc: `Commodity Market Strategist`,
    // },

    // {
    //   name: "Muhammed Jazeel",
    //   image: m4Image,
    //   desc: `Forex Trader, Mentor`,
    // },

    {
      name: "Libin Paul",
      image: m3Image,
      desc: `Forex Trader, Mentor`,
    },
    {
      name: "Praveen Pathiyil",
      image: m14Image,
      desc: `Forex Trader, Mentor`,
    },
    

    {
      name: "Arya Krishnan",
      image: m1Image,
      desc: `Forex Trader, Mentor`,
    },
    // {
    //   name: "Abdul Haleem",
    //   image: m2Image,
    //   desc: `Forex Trader, Mentor`,
    // },
    // {
    //   name: "Reyan Ansari",
    //   image: m13Image,
    //   desc: `Forex Trader, Mentor`,
    // },
   
    

  ];

  return (
    <div className="our-team">
      <div className="container">
        <div className="row section-row">
          <div className="col-lg-12">
            <div className="section-title section-title-center">
              <h3 className="wow fadeInUp">Our team</h3>
              <h2
                style={{ fontWeight: 600 }}
                className="text-anime-style-3"
                data-cursor="-opaque"
              >
                Collaboration at the core of innovation
              </h2>
            </div>
          </div>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
          className="team-swiper"
        >
          {teamMembers.map((member, index) => (
            <SwiperSlide key={index}>
              <div className="team-item wow fadeInUp">
                <div className="team-image  rounded-3xl bg-[#DBE0E3]">
                  <a href="#" data-cursor-text="View"  >
                    <figure className="image-anime translate-y-6">
                      <Image placeholder="blur" src={member.image} alt={member.name} width={500} height={500} />
                    </figure>
                  </a>
                </div>

                <div className="team-body">
                  <div className="team-content">
                    <h3>
                      <a href="#">{member.name}</a>
                    </h3>
                  </div>
                  <div className="team-social-list">
                    <p className="text-white/70">{member.desc}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
