import { BsFilter } from "react-icons/bs";
import { FaPlane } from "react-icons/fa";
import React, { useEffect, useState } from "react";

import Sort from "../components/FlightDetails/Sort";
import FlightCard from "../components/FlightDetails/FlightCard";
import {
  filterOptions,
  flightsOptions,
  sortOptions,
} from "../components/common/Options";

function Home() {

  const [showFilter, setShowFilter] = useState(true);
  const [flight, setFlight] = useState(flightsOptions);
  const [filterOptionsSelected, setFilterOptionsSelected] = useState([]);


  //sort function
  const handleSortChange = (sortOption) => {
    if (sortOption?.value === "price") {
      if (sortOption?.type === "asc") {
        const sorttedFlights = [...flight].sort((a, b) => a.price - b.price);
        setFlight(sorttedFlights);
      } else if (sortOption?.type === "desc") {
        const sorttedFlights = [...flight].sort((a, b) => b.price - a.price);
        setFlight(sorttedFlights);
      }
    } else if (sortOption?.value === "duration") {
      if (sortOption?.type === "asc") {
        const sorttedFlights = [...flight].sort(
          (a, b) => a.durationCoutner - b.durationCoutner,
        );
        setFlight(sorttedFlights);
      } else if (sortOption?.type === "desc") {
        const sorttedFlights = [...flight].sort(
          (a, b) => b.durationCoutner - a.durationCoutner,
        );
        setFlight(sorttedFlights);
      }
    }
  };

  
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setFilterOptionsSelected((prev) => [...prev, value]);
    } else {
      setFilterOptionsSelected((prev) => prev.filter((item) => item !== value));
    }
  };

  const handleSubmitFilter = () => {
    if (filterOptionsSelected.length === 0) {
      setFlight(flightsOptions);
      setShowFilter(false);
      return;
    }
    const filteredFlights = flightsOptions.filter((f) => filterOptionsSelected.includes(f.FlightName));
    setFlight(filteredFlights);
    setShowFilter(false);
  };

  const handleResetFilter = () => {
    setFilterOptionsSelected([]);
    setFlight(flightsOptions);
    setShowFilter(false);
  };

  return (
    <div className=" bg-slate-50 font-sans">
      <Sort onsortChange={handleSortChange} />
      <div className="max-w-7xl mx-auto px-6 pb-16 relative">
        <button
          onClick={() => {
            setShowFilter(!showFilter);
          }}
          className="hidden lg:flex items-center gap-1 flex-col absolute -left-16 top-2 bg-emerald-500 text-white text-[11px] font-bold px-2 py-3 rounded-r-full shadow"
        >
          <BsFilter size={14} />
          FILTER
        </button>
        {showFilter && (
          <div className=" z-10 hidden lg:flex flex-col gap-4 absolute -left-16 top-16 bg-white text-slate-800 text-[13px] font-semibold px-4 py-3  shadow">
            <div className=" items-center gap-2">
              {filterOptions.map((item) => (
                <div key={item.value} className=" gap-2 flex">
                  <input
                    onChange={(e) => {
                      handleCheckboxChange(e);
                    }}
                    type="checkbox"
                    value={item.value}
                    checked={filterOptionsSelected.includes(item.value)}
                    name=""
                    id=""
                  />{" "}
                  <p className="py-1">{item.lable}</p>
                </div>
              ))}
              <div className="flex justify-end gap-3">
                <button className="bg-gray-100 px-3 mt-3 cursor-pointer" onClick={handleResetFilter}>Reset</button>
                <button onClick={handleSubmitFilter} className="bg-button px-3 mt-3 text-white rounded-xl py-1">
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}

        {flight.map((f) => (
          <FlightCard key={f.id} flight={f} />
        ))}
      </div>
    </div>
  );
}
export default Home;
