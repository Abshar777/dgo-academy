import React from "react";
import { PRIVACY_POLICY_CONTENT, PRIVACY_POLICY_EMAIL, type PolicyBlock } from "@/data/privacyPolicyContent";

const socialLinks = [
  {
    icon: "fa-brands fa-linkedin",
    href: "https://www.linkedin.com/company/delta-international-academy/mycompany/?viewAsMember=true",
  },
  {
    icon: "fa-brands fa-facebook-f",
    href: "https://www.facebook.com/profile.php?id=100084051907653",
  },
  {
    icon: "fa-brands fa-instagram",
    href: "https://instagram.com/delta_international_institute?igshid=YmMyMTA2M2Y=",
  },
  {
    icon: "fa-brands fa-twitter",
    href: "https://twitter.com/deltainternati3",
  },
  {
    icon: "fa-brands fa-youtube",
    href: "https://www.youtube.com/channel/UCrxRRxzEy84uX-MZqxFSy2g",
  },
];

function renderBlock(block: PolicyBlock, i: number) {
  switch (block.type) {
    case "h3":
      return (
        <h3
          key={i}
          style={{ color: "var(--primary-color)", fontWeight: 700, marginTop: "2.5rem", marginBottom: "1rem" }}
        >
          {block.text}
        </h3>
      );
    case "h4":
      return (
        <h4
          key={i}
          id={block.id ?? undefined}
          style={{ color: "var(--primary-color)", fontWeight: 600, marginTop: "1.75rem", marginBottom: "0.75rem", scrollMarginTop: "120px" }}
        >
          {block.text}
        </h4>
      );
    case "h5":
      return (
        <h5 key={i} style={{ fontWeight: 600, marginTop: "1.25rem", marginBottom: "0.5rem" }}>
          {block.text}
        </h5>
      );
    case "ul":
      return (
        <ul key={i} style={{ listStyleType: "disc" }} className="pl-5 mb-4">
          {block.items.map((item, j) => (
            <li key={j}>
              <p>{item}</p>
            </li>
          ))}
        </ul>
      );
    case "p":
    default:
      return <p key={i}>{block.text}</p>;
  }
}

const Privacypolicy: React.FC = () => {
  return (
    <div className="page-single-post">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="post-content">
              <div className="post-entry">
                <h2
                  style={{ fontWeight: 600 }}
                  className="wow fadeInUp"
                  data-wow-delay="0.8s"
                >
                  Privacy &amp; Cookie Policy
                </h2>

                <p style={{ opacity: 0.75 }}>
                  This Privacy and Cookie Policy explains how DGO Academy (&ldquo;DGO&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo; or
                  &ldquo;us&rdquo;) collects, uses, discloses and protects personal data, and how we
                  use cookies and similar technologies on our website.
                </p>

                {PRIVACY_POLICY_CONTENT.map(renderBlock)}

                <br />

                <p>
                  <b>Contact</b>
                </p>
                <p>
                  For questions, requests or concerns regarding this Privacy and Cookie Policy,
                  please contact us at{" "}
                  <a href={`mailto:${PRIVACY_POLICY_EMAIL}`}>{PRIVACY_POLICY_EMAIL}</a>.
                </p>
              </div>

              {/* Tags & Social Links */}
              <div className="post-tag-links">
                <div className="row align-items-center">
                  <div className="col-lg-8"></div>

                  <div className="col-lg-4">
                    <div
                      className="post-social-sharing wow fadeInUp"
                      data-wow-delay="0.5s"
                    >
                      <ul>
                        {socialLinks.map((link, index) => (
                          <li key={index}>
                            <a href={link.href}>
                              <i className={link.icon}></i>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              {/* End Tags & Social */}
            </div>
            {/* End Post Content */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacypolicy;
