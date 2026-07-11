import React from "react";
import { FaLocationDot, FaPlane } from "react-icons/fa6";

function DepatureDetails({
  label,
  date,
  depTime,
  depCity,
  arrTime,
  arrCity,
  stopCode,
  duration,
  logo,
  FlightName,
}) {
  return (
    <div className="py-3">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[11px] font-bold text-primary ">{label}</span>
        <span className="text-[11px] text-slate-500">On {date}</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 w-40 shrink-0">
          <div className="w-10 h-10 rounded-md flex items-center justify-center ">
            <img src={logo} alt="" />
          </div>
          <div>
            <div className="text-[12px] font-semibold text-slate-700">
              {FlightName}
            </div>
            <div className="text-[11px] text-slate-400">ET852</div>
            <div className="text-[11px] text-slate-400">Economy</div>
          </div>
        </div>
        <div className="w-full">
          <div className="flex items-center flex-1 ">
            <div className="text-right w-16 ">
              <div className="text-[15px] font-bold text-slate-800 leading-none">
                {depTime}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">{depCity}</div>
            </div>

            <div className="flex-1 flex flex-col items-center px-3">
              <div className="text-[10px] font-semibold text-slate-400 tracking-wide mb-1">
                {stopCode} {stopCode}
              </div>
              <div className="relative w-full flex items-center">
                <FaLocationDot size={14} className="text-primary" />
                <div className="flex-1 border-t-2 border-dotted border-sky-300 mx-1 relative">
                  <FaPlane
                    size={14}
                    className="text-primary absolute -top-2 right-0"
                  />
                </div>
              </div>
            </div>

            <div className="text-left w-16 ">
              <div className="text-[15px] font-bold text-slate-800 leading-none">
                {arrTime}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">{arrCity}</div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400  w-full text-center ">
            <div className="flex justify-center">
              <p> Total Time: {duration}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DepatureDetails;
