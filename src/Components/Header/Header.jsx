import React from "react";

import Navlinks from "../ui/Navlinks";

function Header() {
  return (
    <div className=" flex flex-col md:flex-row justify-between w-screen p-5 border border-white/15 bg-black/50 backdrop-blur-5xl fixed top-0 z-50 px-10 py-3 my-3  ">
      {/* name div */}

      <div className="w-full sm:w-[50%] flex gap-5 justify-center items-center py-2">
        <span className="text-2xl text-brand-white font-jakarta font-bold hover:text-neon">
          Akshat-Sharma
        </span>

        <span className="font-space text-brand-white "> [WEB DEVELOPER] </span>
      </div>

      {/* navlink div */}

      <div className="w-full sm:w-[50%] text-brand-white py-2">
        <Navlinks />
      </div>
    </div>
  );
}

export default Header;
