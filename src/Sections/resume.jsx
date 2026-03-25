import React from "react";

function Resume() {
  const experience = [
    {
      title: "Senior Front-End Developer",
      company: "Harvoxx Tech Hub",
      period: "2025 - Present",
      description:
        "Leading front-end development projects using React and Tailwind CSS.",
    },
    {
      title: "HTML/CSS Tutor",
      company: "Harvoxx Tech Hub",
      period: "2026- present",
      description: "Tutoring students on HTML and CSS to build Wesbsites",
    },
    {
      title: "Prompt Engineer",
      company: "Harvoxx Tech Hub",
      period: "2026 - 2025",
      description:
        "Designing and optimizing prompts for AI models to enhance performance and accuracy.",
    },
  ];

  const education = [
    {
      institution: "Tech University",
      degree: "Front-End Web Development Certificate",
      year: "2026",
      description: "Graduated with honors in WEb Development",
    },
    {
      institution: "Online Platform",
      degree: "Prompt Engineering Certificate",
      year: "2026",
      description: "Completed Prompt Engineering Cohort-2",
    },
  ];

  const skills = [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "HTML & CSS",
    "Git",
    "Responsive Design",
    "UI/UX Principles",
    "Problem Solving",
    "Prompt Engineering",
    "AI Manipulation",
    "A! Optimization, Creative Prompting",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-16 md:mb-20" data-aos="fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            My <span className="text-yellow-600">Resume & Experience</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          <div className="lg:col-span-2" data-aos="fade-right">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8">
              💼 Work Experience
            </h3>
            <div className="space-y-6 sm:space-y-8">
              {experience.map((job, index) => (
                <div
                  key={index}
                  className="bg-gray-800 hover:bg-gray-750 rounded-lg p-5 sm:p-6 border-l-4 border-yellow-600 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-white">
                        {job.title}
                      </h4>
                      <p className="text-yellow-600 font-semibold text-sm sm:text-base">
                        {job.company}
                      </p>
                    </div>
                    <span className="text-gray-400 text-xs sm:text-sm inline-block">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm sm:text-base">
                    {job.description}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-10 sm:mt-12 mb-6 sm:mb-8">
              🎓 Education
            </h3>
            <div className="space-y-6 sm:space-y-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="bg-gray-800 rounded-lg p-5 sm:p-6 border-l-4 border-yellow-600"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-white">
                        {edu.degree}
                      </h4>
                      <p className="text-yellow-600 font-semibold text-sm sm:text-base">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="text-gray-400 text-xs sm:text-sm inline-block">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm sm:text-base">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div data-aos="fade-left">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8">
              🛠️ Skills
            </h3>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 sm:p-8">
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-yellow-600 hover:bg-yellow-500 text-black font-semibold rounded-lg text-sm transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <a
                href="./resume.pdf"
                className="inline-block mt-6 px-6 py-3 bg-yellow-600 hover:bg-yellow-500 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resume;
