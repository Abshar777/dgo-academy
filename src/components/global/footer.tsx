import React from 'react';
import logoImage from "@/../public/images/my/logo.webp";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaLinkedin, FaSnapchat, FaTiktok, FaYoutube } from 'react-icons/fa';
import { FaX } from 'react-icons/fa6';
import CookiePreferencesLink from './CookiePreferencesLink';

export default function MainFooter() {
  const quickLinks = [
    { name: 'home', href: '/' },
    { name: 'about us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const courses = [
    'Market Break Out',
    'Market Making Cycle',
    'WD Gann Astro',
    'HADC',
    'Gann Intermediate',
  ];

  const socialLinks = [
    {
      icon: <FaLinkedin />,
      href: 'https://www.linkedin.com/company/delta-international-academy/mycompany/?viewAsMember=true',
    },
    {
      icon: <FaFacebook />,
      href: 'https://www.facebook.com/profile.php?id=100092268086708',
    },
    {
      icon: <FaInstagram />,
      href: 'https://instagram.com/delta_international_institute?igshid=YmMyMTA2M2Y=',
    },
    {
      icon: <FaX />,
      href: 'https://x.com/DeltaI17228',
    },
    {
      icon: <FaSnapchat />,
      href: ' https://www.snapchat.com/add/deltamens1?share_id=lbwxHFqwycE&locale=en-GB',
    },
    {
      icon: <FaYoutube />,
      href: 'https://www.youtube.com/channel/UCrxRRxzEy84uX-MZqxFSy2g',
    },
    {
      icon: <FaTiktok />,
      href: 'https://www.tiktok.com/@deltainstitute?_r=1&_t=ZS-910aLwB4FHT',
    },

  ];

  const contactItems = [
    {
      icon: 'images/icon-mail-white.svg',
      content: (
        <a href="mailto:info@dgoacademy.com">info@dgoacademy.com</a>
      ),
    },
    // {
    //   icon: 'images/icon-phone-white.svg',
    //   content: <a href="tel:+971507528009">+971507528009</a>,
    // },
    {
      icon: 'images/icon-location-white.svg',
      content: (
        <>
          Health Centre - Villa no 25 18th St - Al Qusais - Al Twar 5 - Dubai
        </>
      ),
    },
  ];

  return (
    <footer className="main-footer bg-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-12">
            {/* About Footer Start */}
            <div className="about-footer">
              {/* Footer Logo Start */}
              <div className="footer-logo">
                <Image placeholder="blur" src={logoImage} alt="" width={500} height={500} />
              </div>
              {/* Footer Logo End */}

              {/* About Footer Content Start */}
              <div className="about-footer-content">
                <span style={{
                  opacity: "0",
                  position: "absolute",
                }}>
                  Best Forex, Crypto and Market trading academy in dubai At DGO Academy,Guinness World Record Holding Trading Institute, trading is more than numbers
                  on a screen it’s a life-changing skill. Founded by seasoned
                  traders and educators, DGO has become a global hub for
                  Forex, Crypto, and advanced market education
                </span>
                <p>
                  DGO Academy offers expert-led Forex, Crypto
                  and Market courses with transparent fees and global mentors.
                  Start learning online or offline today.
                </p>
              </div>
              {/* About Footer Content End */}
            </div>
            {/* About Footer End */}
          </div>

          <div className="col-lg-2 col-md-3">
            {/* Footer Links Start */}
            <div className="footer-links">
              <h3>quick links</h3>
              <ul>
                {quickLinks.map((link, i) => (
                  <li key={i}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            {/* Footer Links End */}
          </div>

          <div className="col-lg-3 col-md-4">
            {/* Footer Links Start */}
            <div className="footer-links">
              <h3>Courses</h3>
              <ul>
                {courses.map((course, i) => (
                  <li key={i}>
                    <a href="#courses">{course}</a>
                  </li>
                ))}
              </ul>
            </div>
            {/* Footer Links End */}
          </div>

          <div className="col-lg-3 col-md-5">
            {/* Footer Contact Box Start */}
            <div className="footer-contact-box footer-links">
              <h3>contact us</h3>

              {contactItems.map((item, i) => (
                <div className="footer-contact-item" key={i}>
                  <div className="icon-box">
                    <img src={item.icon} alt="" />
                  </div>
                  <div className="footer-contact-content">
                    <p>{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* Footer Contact Box End */}
          </div>

          <div className="col-lg-12">
            {/* Footer Social Links Start */}
            <div className="footer-social-link">
              <hr />
              <ul>
                {socialLinks.map((social, i) => (
                  <li key={i}>
                    <a href={social.href}>
                      {social.icon}
                    </a>
                  </li>
                ))}
              </ul>
              <hr />
            </div>
            {/* Footer Social Links End */}
          </div>
        </div>

        {/* Footer Copyright Section Start */}
        <div className="footer-copyright">
          <div className="row align-items-center">
            <div className="col-md-6">
              {/* Footer Copyright Start */}
              <div className="footer-copyright-text">
                <p style={{
                  position: "relative"
                }} className=''>  DGO Academy Copyright © 2025 All Rights Reserved.</p>
                <p style={{ position: "relative", opacity: 0.7, fontSize: "13px", marginTop: "8px" }}>
                  DGO Academy is an educational institution and does not provide financial advice or brokerage services.
                </p>
              </div>
              {/* Footer Copyright End */}
            </div>

            <div className="col-md-6">
              {/* Footer Terms Condition Start */}
              <div className="footer-terms-condition">
                <ul>
                  <li><a href="/disclaimer">disclaimer</a></li>
                  <li><a href="/privacy-policy">privacy policy</a></li>
                  <li><a href="/privacy-policy#cookies">cookie policy</a></li>
                  <li><a href="/termsandcondition">terms & conditions</a></li>
                  <li><a href="/payment-refund-policy">payment & refund policy</a></li>
                  <CookiePreferencesLink />
                </ul>
              </div>
              {/* Footer Terms Condition End */}
            </div>
          </div>
        </div>
        {/* Footer Copyright Section End */}
      </div>
    </footer>
  );
}
