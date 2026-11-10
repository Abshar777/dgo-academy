import React from "react";
import g2Image from "@/../public/images/new/2.jpg";
import g4Image from "@/../public/images/new/1.jpg";
import Image from "next/image";

const OurSpecialized = () => {
  //     Market Break Out	2,204
  //     Delta Wave Theory	7,348
  //     Market Making Cycle	12,859
  //     WD Gann Astro	36,740
  //     HADC	2,500
  //     Gann Intermediate	500

  //     Crypto Genesis	2,200
  // Crypto Mastery	500

  const courses = [
    {
      name: "Market Break Out",
      price: 2204,
    },
    {
      name: "Delta Wave Theory",
      price: 7348,
    },
    {
      name: "Market Making Cycle",
      price: 12859,
    },
    {
      name: "WD Gann Astro",
      price: 36740,
    },
    {
      name: "HADC",
      price: 2500,
    },
    {
      name: "Gann Intermediate",
      price: 500,
    },
    {
      name: "Crypto Genesis",
      price: 2200,
    },
    {
      name: "Crypto Mastery",
      price: 500,
    },
  ];

  return (
    <div id="courses" className="our-specialized">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            {/* Specialized Content Start */}
            <div className="specialized-content">
              {/* Section Title Start */}
              <div className="section-title">
                <h3 className="wow fadeInUp">Our Courses</h3>
                <h2 style={{ fontWeight: 600 }} className="text-anime-style-3" data-cursor="-opaque">
                  Explore our courses
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.25s">
                  We offer a wide range of courses to help you learn trading and become a successful trader.
                </p>
              </div>
              {/* Section Title End */}

              {/* Specialized Body Start */}
              <div className="specialized-body">
                {/* Specialized List Box Start */}
                {courses.map((course, index) => (
                  <div key={index} className="specialized-list-box wow fadeInUp" data-wow-delay="0.5s">
                    <div className="specialized-list-title">
                      <h3>{course.name}</h3>
                    </div>
                  </div>
                ))}
                {/* Specialized List Box End */}

                {/* Specialized List Box Start */}

                {/* Specialized List Box End */}
              </div>
              {/* Specialized Body End */}
            </div>
            {/* Specialized Content End */}
          </div>

          <div className="col-lg-6">
            {/* Specialized Image Start */}
            <div className="specialized-image">
              {/* Specialized Img Start */}
              <div className="specialized-img-1">
                <figure className="image-anime reveal">
                  <Image width={500} height={500} className="w-full h-full object-cover" placeholder="blur" src={g2Image} alt="" />
                </figure>
              </div>
              {/* Specialized Img End */}

              {/* Specialized Img Start */}
              <div className="specialized-img-2">
                <figure className="image-anime reveal">
                  <Image width={500} height={500} className="w-full h-full object-cover" placeholder="blur" src={g4Image} alt="" />
                </figure>
              </div>
              {/* Specialized Img End */}

              {/* Expert Doctor Start */}
              <div className="expert-doctor">
                <div className="icon-box">
                  <img src="/images/icon-phone-white.svg" alt="" />
                </div>
                <div className="expert-doctor-content">
                  <h3>
                    <a href="tel:+971507528009">+971507528009</a>
                  </h3>
                  <p>Call Us</p>
                </div>
              </div>
              {/* Expert Doctor End */}
            </div>
            {/* Specialized Image End */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurSpecialized;
