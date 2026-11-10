import React from "react";

const ErrorPage: React.FC = () => {
  return (
    <div className="error-page">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            {/* Error Image */}
            

            {/* Error Content */}
            <div className="error-page-content">
              <div className="section-title">
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                  Oops! page not found
                </h2>
              </div>

              <div className="error-page-content-body">
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  The page you are looking for does not exist.
                </p>
                <a
                  className="btn-default wow fadeInUp"
                  data-wow-delay="0.4s"
                  href="/"
                >
                  back to homepage
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
