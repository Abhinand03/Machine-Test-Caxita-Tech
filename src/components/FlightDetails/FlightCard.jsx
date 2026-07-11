import React from "react";
import { BiChevronDown } from "react-icons/bi";

import DepatureDetails from "./DepatureDetails";

function FlightCard({ flight }) {
  return (
    <div className="relative bg-white rounded-xl shadow-sm border border-slate-100 overflow-visible mb-8">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto]">
        <div className="px-5">
          <DepatureDetails
            label="Departure"
            date={flight.depDate}
            depTime={flight.depTime}
            depCity={flight.depCity}
            arrTime={flight.arrTime}
            arrCity={flight.arrCity}
            stopCode={flight.stopCode}
            duration={flight.duration}
            logo={flight.logo}
          />
          <DepatureDetails
            label="RETURN"
            date={flight.retDate}
            depTime={flight.retDepTime}
            depCity={flight.retDepCity}
            arrTime={flight.retArrTime}
            arrCity={flight.retArrCity}
            stopCode={flight.retStopCode}
            duration={flight.retDuration}
            logo={flight.logo}

          />
        </div>
        <div className="border-l-2 border-secondary">
          <div className="border-t  md:border-t-0 md:border-l border-slate-300 px-6 py-5 flex flex-col items-center justify-center gap-2 min-w-[190px] bg-slate-50/40">
            <div className="text-[13px] text-secondary line-through">
              KWD {flight.oldPrice}
            </div>
            <div className="text-[19px] font-extrabold text-slate-800">
              KWD {flight.price}
            </div>
            <div className="text-[12px] font-semibold text-fuchsia-600">
              Refundable
            </div>
            <button className="mt-1 px-8 py-2 rounded-full bg-button     text-white text-[13px] font-bold shadow-md hover:opacity-90 transition">
              SELECT +
            </button>
          </div>
          <div className="text-white mt-1 bg-primary w-full text-center text-[11px] font-semibold py-1.5 rounded-br-xl">
            Flight Details
          </div>
        </div>
      </div>

      {flight.badge && (
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-4">
          <span className="bg-sky-400 text-white text-[11px] font-semibold px-4 py-1 rounded-full shadow flex items-center gap-1">
            {flight.badge}
            <BiChevronDown size={13} />
          </span>
        </div>
      )}
    </div>
  );
}

export default FlightCard;
