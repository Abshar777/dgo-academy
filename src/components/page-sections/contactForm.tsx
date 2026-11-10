"use client";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { detectCountry } from "@/lib/utils";

const ContactFormMap: React.FC = () => {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [phoneCode, setPhoneCode] = useState("")
  const url =
    "https://script.google.com/macros/s/AKfycbwgeBuY4w2TVZ7sZaGYoYNfVu-gVLTmEgqWrgcWgiE1WEt0J1_5tEqBFIJe-M9p_tb6QQ/exec";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    setIsLoading(true);
    e.preventDefault();

    try {
      await fetch(url, {
        method: "POST",

        body: JSON.stringify({
          Name: formData.fname,
          Email: formData.email,
          PhoneNumber: phoneCode.replace("+", "") + formData.phone + "_",
          Message: formData.message,
        }),
      });
      toast.success("Message sent successfully");
      setFormData({
        ...formData,
        fname: "",
        lname: "",
        email: "",
        phone: "",
        message: "",
      });
      // router.push(`https://wa.me/+971558602028?text=${formData.fname} ${formData.lname} \n ${formData.email} \n${formData.phone} \n${formData.message}`)
    } catch (error) {
      console.error(error);
      toast.error("Message sent failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    detectCountry()
      .then((code) => {
        setPhoneCode(code);
        setFormData((prev) => ({ ...prev, phone: "" }));
      })
      .catch(() => { });
  }, []);

  const [isValidPhone, setIsValidPhone] = useState(false);

  // Format input and validate
  const phoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value.replace(/\D/g, ""); // remove non-digits



    setFormData({ ...formData, phone: input });

    // Validation: Ensure 10  digits are present

    setIsValidPhone(true);
  };

  return (
    <div className="contact-form-map">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="contact-form-box">
              {/* Contact Form */}
              <div className="contact-us-form">
                <div className="section-title">
                  <h2 className="text-anime-style-3" data-cursor="-opaque">
                    Get in touch with us
                  </h2>
                  <p className="wow fadeInUp" data-wow-delay="0.2s">
                    We're here to answer your questions & explore new
                    possibilities together.
                  </p>
                </div>

                <div
                  className="contact-form wow fadeInUp"
                  data-wow-delay="0.4s"
                >
                  <form id="contactForm" onSubmit={handleSubmit} noValidate>
                    <div className="row">
                      <div className="form-group col-md-6 mb-4">
                        <input
                          type="text"
                          name="fname"
                          className="form-control"
                          placeholder="First Name"
                          value={formData.fname}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-group col-md-6 mb-4">
                        <input
                          type="text"
                          name="lname"
                          className="form-control"
                          placeholder="Last Name"
                          value={formData.lname}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-group col-md-6 mb-4">
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          placeholder="Email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "5px" }} className="form-group col-md-6 mb-4">
                        <select className="form-control" style={{ width: "100px !important" }} name="phoneCode" id="phoneCode" value={phoneCode} onChange={(e) => setPhoneCode(e.target.value)}>
                          <option value="+91">+91</option>
                          <option value="+971">+971</option>
                          {/* gcc countries */}
                          <option value="+966">+966</option>
                          <option value="+973">+973</option>
                          <option value="+974">+974</option>
                          <option value="+968">+968</option>
                          <option value="+965">+965</option>
                          {/* americe and uk and philpines. canada and australia */}
                          <option value="+1">+1</option>
                          <option value="+44">+44</option>
                          <option value="+63">+63</option>
                          <option value="+61">+61</option>
                        </select>
                        <input
                          type="text"
                          name="phone"
                          className="form-control"
                          placeholder="Phone"
                          value={formData.phone}
                          onChange={phoneNumberChange}
                          required
                        />
                      </div>

                      <div className="form-group col-md-12 mb-5">
                        <textarea
                          name="message"
                          className="form-control"
                          rows={4}
                          placeholder="Message..."
                          value={formData.message}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-12">
                        <button
                          disabled={isLoading || !isValidPhone}
                          type="submit"
                          className="btn-default btn-highlighted"
                        >
                          {isLoading ? (
                            <span>
                              sending.....
                            </span>
                          ) : (
                            <span data-hover="Send Message">Send Message</span>
                          )}
                        </button>
                        <div id="msgSubmit" className="h3 hidden"></div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              {/* Google Map */}
              <div className="google-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57725.2151359789!2d55.22574504863279!3d25.276439900000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43ed32d6d1f5%3A0x30c3aca3a1569a9e!2sDelta%20Trading%20Hub!5e0!3m2!1sen!2sin!4v1758971647698!5m2!1sen!2sin"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Map"
                  style={{ width: "100%", height: "100%", border: 0 }}
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactFormMap;
