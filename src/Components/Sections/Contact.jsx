import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

function Contact() {
  return (
    <div className="bg-brand-bg min-h-screen w-full flex flex-col justify-center items-start pt-24 pb-12 px-6 sm:px-12 md:px-16 lg:px-24">
      
      {/* Main Content Container */}
      <div className="w-full max-w-3xl flex flex-col gap-8 md:gap-10">
        
        {/* Heading & Quote Section */}
        <div className="flex flex-col gap-3">
          <span className="text-neon text-sm md:text-base font-mono font-semibold tracking-widest uppercase">
            Contact
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-jakarta font-extrabold text-brand-white tracking-tight leading-tight">
            Let's build something.
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-mono text-brand-gray leading-relaxed mt-2">
            “Have an internship opportunity, a project idea, or just want to chat
            about React and frontend development? My inbox is always open — I’ll
            get back to you within 24 hours.”
          </p>
        </div>

        {/* Contact Links */}
        <div className="flex flex-col text-brand-white gap-4 font-mono text-sm sm:text-base">
          {/* Mail */}
          <a
            href="mailto:akshatmsh69@gmail.com"
            className="inline-flex gap-4 items-center hover:text-neon transition-colors duration-200 w-fit group"
          >
            <span className="border border-white/20 rounded-full p-2 group-hover:border-neon transition-colors duration-200 shrink-0">
              <Mail size={18} strokeWidth={1.5} />
            </span>
            <span className="break-all">akshatmsh69@gmail.com</span>
          </a>

          {/* Phone */}
          <a
            href="tel:+919981320069"
            className="inline-flex gap-4 items-center hover:text-neon transition-colors duration-200 w-fit group"
          >
            <span className="border border-white/20 rounded-full p-2 group-hover:border-neon transition-colors duration-200 shrink-0">
              <Phone size={18} strokeWidth={1.5} />
            </span>
            <span>+91-99813-20069</span>
          </a>

          {/* Address */}
          <div className="inline-flex gap-4 items-center w-fit text-brand-white">
            <span className="border border-white/20 rounded-full p-2 shrink-0">
              <MapPin size={18} strokeWidth={1.5} />
            </span>
            <span>Vijay Nagar, Indore, Madhya Pradesh</span>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Contact;