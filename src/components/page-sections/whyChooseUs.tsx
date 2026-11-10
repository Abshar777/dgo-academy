import { FaChalkboardTeacher } from "react-icons/fa";
import { FaAward } from "react-icons/fa6";
import { IoMdPricetags } from "react-icons/io";
import { MdOutlineMenuBook } from "react-icons/md";
import { RiUserCommunityFill } from "react-icons/ri";

export default function WhyChooseDelta() {
  const items = [
    {
      img: <FaAward />,
      title: "Proven Track Record",
      desc: "Thousands of students trained, many now full-time traders.",
      delay: "",
    },
    {
      img: <FaChalkboardTeacher />,
      title: "Global Mentors",
      desc: "Learn from recognized experts in Forex, Crypto, and Market Analysis.",
      delay: "0.2s",
    },
    {
      img: <IoMdPricetags />,
      title: "Transparent Pricing",
      desc: "Every fee is listed upfront—no hidden charges",
      delay: "0.4s",
    },
    {
      img: <MdOutlineMenuBook />,
      title: "Flexible Learning",
      desc: "Attend classes online or offline, wherever you are",
      delay: "0.6s",
    },
    {
      img: <RiUserCommunityFill />,
      title: "Community Support",
      desc: "Join a thriving global network of traders and investors.",
      delay: "0.6s",
    },
  ];

  return (
    <div className="what-we-do bg-section dark-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="what-we-contant">
              <div className="section-title">
                <h3 className="wow fadeInUp">Why Choose DGO</h3>
                <h2
                  style={{ fontWeight: 600 }}
                  className="text-anime-style-3"
                  data-cursor="-opaque"
                >
                  Why DGO Academy Stands Out
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  DGO Academy builds careers, not just
                  knowledge. Our profit-driven, skill-focused courses train you
                  to think and act like a professional trader, with personal
                  guidance until you’re confident.
                </p>
              </div>

              <div className="what-we-btn wow fadeInUp" data-wow-delay="0.4s">
                <a
                  href="https://wa.me/+971558602028?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20this.%20Could%20you%20please%20provide%20details?"
                  className="btn-default btn-highlighted"
                >
                  contact us
                </a>
                <a href="tel:+971507528009" style={{
                  marginLeft: "1rem"
                }} className="btn-default btn-highlighted">
                  Call Us
                </a>
              </div>

              <div className="what-we-counter-box">
                <h2>
                  <span className="counter">7000</span>+
                </h2>
                <h3>Happy Members</h3>
                <p>
                  We are proud to have helped thousands of students achieve
                  their financial goals.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="what-we-item-list">
              {items.map((item, i) => (
                <div
                  key={i}
                  className="what-we-item wow fadeInUp"
                  data-wow-delay={item.delay}
                >
                  <div className="icon-box">
                    {item.img}
                  </div>
                  <div className="what-we-content">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
