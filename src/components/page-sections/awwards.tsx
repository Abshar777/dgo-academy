import Image from "next/image";
import React from "react";
import grImage from "@/../public/images/my/gr.webp";
import moneyImage from "@/../public/images/my/money.png";
import iffImage from "@/../public/images/my/iff.webp";
import profxImage from "@/../public/images/my/profx.jpg";
import g3Image from "@/../public/our/g3.png";
import g4Image from "@/../public/our/g4.png";

const awards = [
  {
    img: grImage,
    style: { height: "100%", width: "100%" },
    title: "Guines World Record Holder",
    desc: "Recognized for a record-breaking live session.",
    delay: "0s",
  },
  {
    img: moneyImage,
    style: {
      height: "100%",
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#10ccc6",
    },
    title: "Money Conclave Awards",
    desc: "Best Crypto & Blockchain educator of the year 2024",
    delay: "0.2s",
  },
  {
    img: iffImage,
    style: {},
    title: "International Finance Forum",
    desc: "Outstanding Forex Education Provider 2024",
    delay: "0.4s",
  },
  {
    img: g4Image,
    style: {},
    title: "Forex Traders Summit Award",
    desc: "Best Forex Trading Academy 2024",
    delay: "0.6s",
  },
  {
    img: profxImage,
    style: {},
    title: "PROFX AWARDS DUBAI",
    desc: "Best Forex Trading Academy 2024",
    delay: "0.6s",
  },

  {
    img: g3Image,
    style: {},
    title: "Forex Traders Summit Award",
    desc: "Best Forex Trading Academy 2023",
    delay: "0.6s",
  },
];

const Awards = () => {
  return (
    <div className="our-services">
      <div className="container">
        <div className="row section-row align-items-center">
          <div className="col-lg-6">
            {/* Section Title Start */}
            <div className="section-title">
              <h3 className="wow fadeInUp">AWARDS</h3>
              <h2
                style={{ fontWeight: 600 }}
                className="text-anime-style-3"
                data-cursor="-opaque"
              >
                Our Awards
              </h2>
            </div>
            {/* Section Title End */}
          </div>

          <div className="col-lg-6">
            {/* Section Title Content Start */}
            <div
              className="section-title-content wow fadeInUp"
              data-wow-delay="0.2s"
            >
              <p>
                These honors reflect our students’ success stories and the trust
                placed in DGO as a leader in trading education.
              </p>
            </div>
            {/* Section Content Button End */}
          </div>
        </div>

        <div style={{ justifyContent: "center" }} className="row service-list">
          {awards.map((award, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              {/* Service Item Start */}
              <div
                className="service-item active wow fadeInUp"
                data-wow-delay={award.delay}
              >
                {/* Service Image Start */}
                <div className="service-image" style={award.style}>
                  <Image fill placeholder="blur" src={award.img} alt="" style={{ height: "100%", width: "100%" }} />
                </div>
                {/* Service Image End */}

                {/* Service Body Start */}
                <div className="service-body">
                  {/* Service Body Header Start */}
                  <div className="service-body-header">
                    {/* Service Readmore Button Start */}
                    <div className="service-readmore-btn">
                      <a href="service-single.html">
                        <img src="/images/arrow-white.svg" alt="" />
                      </a>
                    </div>
                    {/* Service Readmore Button End */}
                  </div>
                  {/* Service Body Header End */}

                  {/* Service Content Start */}
                  <div className="service-content">
                    <h3>
                      <a href="service-single.html">{award.title}</a>
                    </h3>
                    <p>{award.desc}</p>
                  </div>
                  {/* Service Content End */}
                </div>
                {/* Service Body End */}
              </div>
              {/* Service Item End */}
            </div>
          ))}

          <div className="col-lg-12">
            {/* Section Footer Text Start*/}
            <div className="section-footer-text wow fadeInUp" data-wow-delay="0.8s">
              <p>
                <span>Start</span> Your Financial Freedom Journey -{" "}
                <a href="https://wa.me/+971507528009?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20this.%20Could%20you%20please%20provide%20details?">Start here!</a>
              </p>
            </div>
            {/* Section Footer Text End*/}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Awards;
