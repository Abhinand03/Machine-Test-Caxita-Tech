import { BiChevronDown } from "react-icons/bi";
import { IoAirplaneSharp } from "react-icons/io5";
import { sortDropdownOptions, sortOptions } from "../common/Options";
import { useState } from "react";

function Sort({onsortChange}) {
  const [showSort, setShowSort] = useState(false);
  const handleSortChange = (sortOption) => {
    onsortChange(sortOption);
    setShowSort(false);
  }
  return (
    <div className="max-w-6xl mx-auto px-6 pt-6 pb-4">
      <div className="flex flex-wrap items-center gap-32">
        <div className="relative">
          <button
            onClick={() => {
              setShowSort(!showSort);
            }}
            className="flex items-center gap-1 bg-button text-white text-[13px] font-semibold px-4 py-2 rounded-full shadow"
          >
            Sort : Price <BiChevronDown size={14} />
          </button>
          {showSort && <div className="absolute z-30 top-full left-0 mt-2  bg-white shadow-lg rounded-lg p-2 w-40">
            {
                sortDropdownOptions.map((item) => (
                    <div key={item.id} onClick={() => handleSortChange(item)} className="text-[13px]  font-semibold py-1 px-2 hover:bg-gray-100 rounded cursor-pointer">
                        {item.lable}
                    </div>
                ))
            }<p></p>
          </div>}
        </div>

        <div className="flex gap-1">
          {sortOptions.map((items) => (
            <div
              className={`flex items-center gap-2 ${items.bgColor} ${items.textColor} text-[13px] font-semibold py-2 px-10 ${items.rounded}`}
            >
              <span className="bg-white text-fuchsia-600 rounded-full w-7 h-7 flex items-center justify-center">
                <items.icon size={14} />
              </span>
              {items.title}: <span className="font-bold">{items.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default Sort;
