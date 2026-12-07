import React from "react";

export type PolicyClause = {
  num?: string;
  heading?: string;
  text?: React.ReactNode;
  items?: React.ReactNode[];
  after?: React.ReactNode[];
};

export type PolicySection = {
  title: string;
  intro?: React.ReactNode[];
  clauses?: PolicyClause[];
};

const socialLinks = [
  { icon: "fa-brands fa-linkedin", href: "https://www.linkedin.com/company/delta-international-academy/mycompany/?viewAsMember=true" },
  { icon: "fa-brands fa-facebook-f", href: "https://www.facebook.com/profile.php?id=100084051907653" },
  { icon: "fa-brands fa-instagram", href: "https://instagram.com/delta_international_institute?igshid=YmMyMTA2M2Y=" },
  { icon: "fa-brands fa-twitter", href: "https://twitter.com/deltainternati3" },
  { icon: "fa-brands fa-youtube", href: "https://www.youtube.com/channel/UCrxRRxzEy84uX-MZqxFSy2g" },
];

const h4Style: React.CSSProperties = { color: "var(--primary-color)", fontWeight: 600, marginTop: "1.75rem", marginBottom: "0.75rem" };

interface Props {
  heading: string;
  subheading?: string;
  intro?: React.ReactNode[];
  sections: PolicySection[];
}

const PolicySections: React.FC<Props> = ({ heading, subheading, intro, sections }) => (
  <div className="page-single-post">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="post-content">
            <div className="post-entry">
              <h2 style={{ fontWeight: 600 }} className="wow fadeInUp" data-wow-delay="0.8s">
                {heading}
              </h2>
              {subheading && <p><strong>{subheading}</strong></p>}
              {intro?.map((p, i) => <p key={i}>{p}</p>)}

              {sections.map((s) => (
                <section key={s.title}>
                  <h4 style={h4Style}>{s.title}</h4>
                  {s.intro?.map((p, i) => <p key={i}>{p}</p>)}
                  {s.clauses?.map((c, i) => (
                    <div key={i} style={{ marginBottom: "0.75rem" }}>
                      {c.heading && (
                        <h5 style={{ fontWeight: 600, marginTop: "1.25rem", marginBottom: "0.5rem" }}>
                          {c.num ? `${c.num} ` : ""}{c.heading}
                        </h5>
                      )}
                      {c.text && (
                        <p>
                          {c.num && !c.heading && <strong>{c.num} </strong>}
                          {c.text}
                        </p>
                      )}
                      {c.items && (
                        <ul style={{ listStyleType: "lower-alpha" }} className="pl-5 mb-4">
                          {c.items.map((item, j) => (
                            <li key={j}><p>{item}</p></li>
                          ))}
                        </ul>
                      )}
                      {c.after?.map((p, j) => <p key={j}>{p}</p>)}
                    </div>
                  ))}
                </section>
              ))}
            </div>

            <div className="post-tag-links">
              <div className="row align-items-center">
                <div className="col-lg-8"></div>
                <div className="col-lg-4">
                  <div className="post-social-sharing wow fadeInUp" data-wow-delay="0.5s">
                    <ul>
                      {socialLinks.map((link) => (
                        <li key={link.href}>
                          <a href={link.href}><i className={link.icon}></i></a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default PolicySections;
