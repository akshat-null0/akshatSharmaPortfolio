import React from "react";
import Button from "../ui/Button";
import { MoveUpRight } from "lucide-react";

function AboutMe() {
  return (
    <div className="bg-brand-bg min-h-screen w-full flex flex-col lg:flex-row justify-center items-center pt-20 lg:pt-0 overflow-x-hidden">
      
      {/* Left Column (Neon Poster) */}
      <div className="w-full lg:w-1/2 min-h-[550px] lg:h-full bg-neon flex flex-col justify-between p-6 sm:p-10 lg:p-12 relative overflow-hidden">
        
        {/* Top Section */}
        <div className="w-full flex flex-row justify-between items-start">
          {/* Repeating PORTFOLIO text stack */}
          <div className="flex flex-col select-none font-mono font-black leading-none tracking-tight">
            <span className="text-black/90 text-4xl sm:text-6xl xl:text-7xl">PORTFOLIO</span>
            <span className="text-black/70 text-4xl sm:text-6xl xl:text-7xl">PORTFOLIO</span>
            <span className="text-black/50 text-4xl sm:text-6xl xl:text-7xl">PORTFOLIO</span>
            <span className="text-black/30 text-4xl sm:text-6xl xl:text-7xl">PORTFOLIO</span>
            <span className="text-black/15 text-4xl sm:text-6xl xl:text-7xl">PORTFOLIO</span>
          </div>

          {/* Badge */}
          <div className="bg-brand-bg text-neon px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-mono font-bold tracking-wider rounded self-start shadow-md uppercase">
            Open For Internships
          </div>
        </div>

        {/* Bottom Section */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-6 mt-8 lg:mt-0">
          
          {/* Photo Frame */}
          <div className="relative w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64 bg-brand-white p-2 shadow-2xl -rotate-6 transition-transform hover:rotate-0 duration-300">
            <img
              className="h-full w-full object-cover"
              src="/Images/profile.jpg"
              alt="Akshat Sharma"
            />
          </div>

          {/* Name & Title */}
          <div className="flex flex-col items-center sm:items-end text-brand-bg text-center sm:text-right">
            <span className="font-jakarta font-black text-2xl sm:text-3xl lg:text-4xl tracking-tight">
              AKSHAT-SHARMA
            </span>
            <span className="font-jakarta font-semibold text-base sm:text-xl text-black/80 mt-1">
              MERN Stack Developer
            </span>
          </div>
        </div>
      </div>

      {/* Right Column (Bio & Intro) */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 lg:px-8 py-12 lg:py-20 gap-6 ">
        
        <h1 className="text-brand-white text-2xl sm:text-4xl lg:text-5xl font-mono font-bold leading-tight">
          Building dynamic full-stack applications with the MERN stack — from intuitive UI to reliable server logic.
        </h1>

        <p className="text-gray-400 text-sm sm:text-base lg:text-lg font-space leading-relaxed max-w-xl">
          Full-stack web developer working across React, Node.js, Express, and MongoDB. Enthusiastic about creating fast, responsive products and always eager to take on challenging problems in a collaborative team. Currently seeking internship and junior developer roles.
        </p>

        <div className="pt-2">
          <Button
            label="GitHub"
            icon={<MoveUpRight size={18} />}
            href="https://github.com/akshat69sh"
          />
        </div>

      </div>

    </div>
  );
}

export default AboutMe;