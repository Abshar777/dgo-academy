import React from "react";

const SidebarCTABox = () => {
  return (
    <div className="md:px-10 px-2 py-5">
      <div
        className="sidebar-cta-box wow text-center flex flex-col justify-center items-center px-10  fadeInUp"
        data-wow-delay="0.25s"
      >
        {/* Sidebar CTA Content Start */}

        {/* Sidebar CTA Content End */}

        {/* Sidebar CTA Contact Start */}
        <div className="sidebar-cta-content">
          <h3 className="text-white mb-4">Our Services Available 24/7 for Your Needs</h3>
          <h1 className="text-white hover:text-blue-500 mb-4"><a href="tel:+971507528009" className="text-white">Call +971507528009</a></h1>

          <a href="tel:+971507528009" className="btn-default btn-highlighted">
            Call Us
          </a>
        </div>
        {/* Sidebar CTA Contact End */}
      </div>
    </div>
  );
};

export default SidebarCTABox;
