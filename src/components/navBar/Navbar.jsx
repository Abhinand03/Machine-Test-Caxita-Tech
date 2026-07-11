import React from "react";
import { BiChevronDown } from "react-icons/bi";
import { BsGlobe2 } from "react-icons/bs";

function Navbar() {
  return (
   <header className="w-full bg-primary">
         <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
           <div className="flex items-center gap-2">
             <span className="text-white font-extrabold text-lg tracking-tight">
               ALMUSAFEER
             </span>
           </div>
           <nav className="hidden md:flex items-center gap-5 text-white text-[13px] font-medium">
             <a>Home</a>
             <span className="opacity-50">/</span>
             <a>My Booking</a>
             <span className="opacity-50">/</span>
             <a>Register</a>
             <span className="opacity-50">/</span>
             <a>Login</a>
             <span className="opacity-50">/</span>
             <a>Contact</a>
             <span className="opacity-50">/</span>
             
             <span className="flex items-center gap-1">
               <BsGlobe2 size={14} /> Al musafeer
             </span>
           </nav>
         </div>
       </header>
  );
}

export default Navbar;
