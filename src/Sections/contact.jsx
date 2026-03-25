import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const contactInfo = [
    {
      icon: "📧",
      label: "Email",
      value: "kogibigman@gmail.com",
      link: "mailto:kogibigman@gmail.com",
    },
    {
      icon: "📞",
      label: "Phone",
      value: "+234 904 2730 998",
      link: "tel:+2349042730998",
    },
    {
      icon: "📍",
      label: "Location",
      value: "Port-Harcourt, Nigeria",
      link: "#",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20" data-aos="fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            Let's <span className="text-yellow-600">Work Together</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Feel free to
            reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          <div data-aos="fade-right">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8">
              Contact Info
            </h3>
            <div className="space-y-4 sm:space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  className="block bg-gray-800 hover:bg-yellow-600 hover:text-black rounded-lg p-5 sm:p-6 transition-all duration-300 transform hover:scale-105"
                >
                  <p className="text-3xl sm:text-4xl mb-2">{info.icon}</p>
                  <p className="text-gray-400 text-sm font-semibold mb-1">
                    {info.label}
                  </p>
                  <p className="text-white font-bold text-base sm:text-lg">
                    {info.value}
                  </p>
                </a>
              ))}
            </div>

            <div className="mt-8 sm:mt-10">
              <h4 className="text-xl font-bold text-white mb-4">Follow Me</h4>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/in/ryker-kogi-6200833b6/?lipi=urn%3Ali%3Apage%3Ad_flagship3_people%3Bx%2FMT2ePeTxe03K%2F3v8JASg%3D%3D"
                  className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-800 hover:bg-yellow-600 rounded-lg flex items-center justify-center text-white hover:text-black transition-all duration-300 text-xl sm:text-2xl"
                >
                  in
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=100008395215283"
                  className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-800 hover:bg-yellow-600 rounded-lg flex items-center justify-center text-white hover:text-black transition-all duration-300 text-xl sm:text-2xl"
                >
                  f
                </a>
                <a
                  href="#"
                  className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-800 hover:bg-yellow-600 rounded-lg flex items-center justify-center text-white hover:text-black transition-all duration-300 text-xl sm:text-2xl"
                >
                  💬
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2" data-aos="fade-left">
            <form
              onSubmit={handleSubmit}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 sm:p-8 space-y-4 sm:space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-white font-semibold mb-2 text-sm sm:text-base">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-700 hover:bg-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-600 transition duration-300 text-sm sm:text-base"
                    placeholder="Rykid Kogs"
                  />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2 text-sm sm:text-base">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-700 hover:bg-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-600 transition duration-300 text-sm sm:text-base"
                    placeholder="kogibigman@gmail.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2 text-sm sm:text-base">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-600 transition duration-300 text-sm sm:text-base"
                  placeholder="Front-End Dev inquiry or AI Prompt Engineering"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2 text-sm sm:text-base">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-600 transition duration-300 resize-none text-sm sm:text-base"
                  placeholder="stRYK ME..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-yellow-600 hover:bg-yellow-500 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-105 text-base sm:text-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
