import React from "react";
import { CornerDownRight, SquareChevronRight } from "lucide-react";

function Resume() {
  const skills = [
    "Purchase invoice entry",
    "Sale invoice creation",
    "GSTR-1 & GSTR-3B Reconciliation",
    "AutoCAD 2D drafting",
    "AutoCAD floor plan designing",
    "SketchUp 3D designing",
  ];

  return (
    <main className="w-full min-h-screen lg:h-screen pt-24 pb-12 lg:pb-4 px-6 sm:px-8 lg:px-14 bg-brand-black text-white flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden select-none">
      
      {/* Left Column: Summary, Skills, Education */}
      <div className="w-full lg:w-[46%] flex flex-col justify-start gap-6 py-2 pr-0 lg:pr-10 lg:h-full">
        <h1 className="text-4xl lg:text-5xl font-bold text-[#dbfe2c] font-mono tracking-tight">
          Resume
        </h1>

        {/* Professional Summary */}
        <section className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <CornerDownRight size={22} color="#dbfe2c" />
            <h2 className="text-[#dbfe2c] font-bold tracking-wide text-base lg:text-lg">
              PROFESSIONAL SUMMARY
            </h2>
          </div>
          <p className="font-mono text-sm lg:text-base text-zinc-300 leading-snug pl-7">
            Results-driven Accounts Assistant with specialized skills in Tally Prime and GST reconciliation. Technical Drafter skilled in AutoCAD 2D floor plan design. Combines design expertise with strong administrative capabilities in Tally Prime, including invoice management and financial data reconciliation.
          </p>
        </section>

        {/* Skills */}
        <section className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <CornerDownRight size={22} color="#dbfe2c" />
            <h2 className="text-[#dbfe2c] font-bold tracking-wide text-base lg:text-lg">
              SKILLS
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-7 font-mono text-sm lg:text-base text-zinc-300">
            {skills.map((skill, index) => (
              <li key={index} className="flex items-center gap-2">
                <SquareChevronRight size={18} color="#dbfe2c" strokeWidth={1.5} className="shrink-0" />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Education */}
        <section className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <CornerDownRight size={22} color="#dbfe2c" />
            <h2 className="text-[#dbfe2c] font-bold tracking-wide text-base lg:text-lg">
              EDUCATION
            </h2>
          </div>
          <div className="flex flex-col gap-3 pl-7 font-mono text-sm lg:text-base">
            <div className="flex items-start gap-2.5">
              <SquareChevronRight size={18} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <div>
                <span className="text-base lg:text-lg text-white font-semibold">DPS Panipat</span>
                <p className="text-white/60 text-sm">Class XII • 2020</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <SquareChevronRight size={18} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <div>
                <span className="text-base lg:text-lg text-white font-semibold">INIFD Indore</span>
                <p className="text-white/60 text-sm">Interior Designing (Two-year advance certificate course) • 2023</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Right Column: Experience */}
      <div className="w-full lg:w-[54%] flex flex-col justify-start gap-4 py-2 mt-8 lg:mt-0 pl-0 lg:pl-10 lg:h-full border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-2">
        <h1 className="text-4xl lg:text-5xl font-bold text-[#dbfe2c] font-mono tracking-tight">
          Experience
        </h1>

        {/* Job 1 */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <CornerDownRight size={22} color="#dbfe2c" />
            <h2 className="text-[#dbfe2c] text-lg lg:text-xl font-bold">
              BOOK KEEPER
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-white/70 pl-7 mb-0.5">
            <span className="text-[#dbfe2c] font-semibold">Kapil Automobiles</span>, Indore, MP | Feb 2024 – Aug 2026
          </p>
          <div className="flex flex-col gap-1 pl-7 font-mono text-sm lg:text-[15px] text-zinc-300 leading-snug">
            <div className="flex items-start gap-2">
              <SquareChevronRight size={16} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <p>Developed technical understanding of HCV spare parts and inventory management.</p>
            </div>
            <div className="flex items-start gap-2">
              <SquareChevronRight size={16} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <p>Managed end-to-end bookkeeping in Tally Prime, including high-volume purchase and sales invoices.</p>
            </div>
            <div className="flex items-start gap-2">
              <SquareChevronRight size={16} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <p>Streamlined tax compliance by exporting GSTR-1 & GSTR-3B data and coordinating with the CA.</p>
            </div>
            <div className="flex items-start gap-2">
              <SquareChevronRight size={16} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <p>Maintained organized physical and digital records to ensure seamless inventory tracking.</p>
            </div>
          </div>
        </div>

        {/* Job 2 */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <CornerDownRight size={22} color="#dbfe2c" />
            <h2 className="text-[#dbfe2c] text-lg lg:text-xl font-bold">
              Interior Designer
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-white/70 pl-7 mb-0.5">
            <span className="text-[#dbfe2c] font-semibold">FAMS exhibition and events</span>, Jabal Ali, Dubai, UAE | Nov 2023 – Jan 2024
          </p>
          <div className="flex flex-col gap-1 pl-7 font-mono text-sm lg:text-[15px] text-zinc-300 leading-snug">
            <div className="flex items-start gap-2">
              <SquareChevronRight size={16} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <p>Applied exhibition design principles to maximize brand visibility and visitor flow.</p>
            </div>
            <div className="flex items-start gap-2">
              <SquareChevronRight size={16} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <p>Assisted in spatial planning and conceptualization of custom stalls across industries.</p>
            </div>
            <div className="flex items-start gap-2">
              <SquareChevronRight size={16} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <p>Collaborated on transitioning 2D floor plans to 3D visualizations for client presentations.</p>
            </div>
            <div className="flex items-start gap-2">
              <SquareChevronRight size={16} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <p>Gained hands-on experience in material selection, lighting layouts, and graphic integration.</p>
            </div>
          </div>
        </div>

        {/* Job 3 */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <CornerDownRight size={22} color="#dbfe2c" />
            <h2 className="text-[#dbfe2c] text-lg lg:text-xl font-bold">
              Anand’s Interior’s
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-white/70 pl-7 mb-0.5">
            <span className="text-[#dbfe2c] font-semibold">Anand’s Interior’s</span>, Indore, MP | Jan 2021 – Oct 2023
          </p>
          <div className="flex flex-col gap-1 pl-7 font-mono text-sm lg:text-[15px] text-zinc-300 leading-snug">
            <div className="flex items-start gap-2">
              <SquareChevronRight size={16} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <p>Conducted field site visits to perform measurements and analyze plot constraints.</p>
            </div>
            <div className="flex items-start gap-2">
              <SquareChevronRight size={16} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <p>Drafted 2D floor plans, elevation layouts, and detailed spatial drawings in AutoCAD.</p>
            </div>
            <div className="flex items-start gap-2">
              <SquareChevronRight size={16} color="#dbfe2c" strokeWidth={1.5} className="mt-1 shrink-0" />
              <p>Developed 3D models and spatial renderings for residential design presentations.</p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

export default Resume;