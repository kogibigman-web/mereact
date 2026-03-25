import React from "react";
import Img from "../assets/IMG2.jpg";
import TypingEffect from "../components/typingeffect";

function Hero() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 flex items-center justify-center px-4 sm:px-6 md:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center w-full max-w-6xl">
        <div className="space-y-6" data-aos="fade-up">
          <div>
            <p className="text-sm font-semibold tracking-widest text-yellow-600 uppercase mb-2">
              Welcome to my portfolio
            </p>
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              KOGI RYKER SUPERIOR
            </h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-300">
              I am a
              <span className="text-yellow-500 ml-2">
                <TypingEffect
                  texts={["Front-End Developer", "Prompt Engineer"]}
                  speed={100}
                  pause={3000}
                />
              </span>
            </h2>
          </div>
          <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-lg">
            Passionate about building beautiful, functional, and user-centric
            digital experiences. Specializing in modern web development with
            cutting-edge technologies.
          </p>
          <div className="flex flex-wrap gap-4 pt-6">
            <a
              href="https://harvoxx-gamma.vercel.app/"
              className="px-8 py-3 bg-yellow-600 hover:bg-yellow-500 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-yellow-600 hover:border-yellow-500 text-yellow-600 hover:text-yellow-500 font-bold rounded-lg transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>
        </div>
        <div
          className="relative flex justify-center"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-white to-cyan-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>

            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-yellow-600 shadow-2xl">
              <img
                src={Img}
                alt="Kogi Ryker Superior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Hero;
