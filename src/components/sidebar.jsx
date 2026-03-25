import { useState } from "react";
import { Link } from "react-scroll";

function Sidebar() {
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Resume", id: "resume" },
    { label: "Contact", id: "contact" },
  ];

  const socialLinks = [
    {
      icon: "in",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ryker-kogi-6200833b6/?lipi=urn%3Ali%3Apage%3Ad_flagship3_people%3Bx%2FMT2ePeTxe03K%2F3v8JASg%3D%3D",
    },
    {
      icon: "f",
      label: "Facebook",
      url: "https://www.facebook.com/profile.php?id=100008395215283",
    },
    {
      icon: "📱",
      label: "Whatsapp",
      url: "https://wa.me/message/J2YBZTM2JOMTK1",
    },
    { icon: "📧", label: "Email", url: "mailto:kogibigman@gmail.com" },
  ];

  return (
    <aside className="sidebar flex flex-col justify-between box-shadow-lg-0px-10px-10px-gray-900">
      <div className="mb-12">
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="cursor-pointer"
          onClick={() => setActiveSection("home")}
        >
          <h2 className="text-2xl font-bold text-yellow-600 hover:text-yellow-400 transition-colors">
            KRS
          </h2>
          <p className="text-xs text-gray-400 mt-1">Portfolio</p>
        </Link>
      </div>

      <nav className="flex-1">
        <div className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.id}
              smooth={true}
              duration={500}
              className={`block px-4 py-3 rounded-lg cursor-pointer transition-all duration-300 font-medium text-sm uppercase tracking-wider ${
                activeSection === item.id
                  ? "bg-yellow-600 text-black"
                  : "text-gray-400 hover:text-yellow-600 hover:bg-gray-800"
              }`}
              onClick={() => setActiveSection(item.id)}
              spy={true}
              offset={-100}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      <div className="border-t border-gray-700 pt-8">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">
          Connect
        </p>
        <div className="grid grid-cols-4 gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.url}
              title={social.label}
              className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-800 hover:bg-yellow-600 text-gray-400 hover:text-black transition-all duration-300 text-lg"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-700 pt-6 mt-8">
        <p className="text-xs text-gray-500 text-center">
          © 2026 Kogi Ryker. All rights reserved.
        </p>
      </div>
    </aside>
  );
}
export default Sidebar;
