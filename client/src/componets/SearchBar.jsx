import { VscVscode } from "react-icons/vsc";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";

import { RiLayoutLeftLine  , RiLayoutBottomLine ,  RiLayoutRightLine , RiLayoutGridLine } from "react-icons/ri";
import { FiMinus } from "react-icons/fi";
import { MdOutlineClose } from "react-icons/md";
const SearchBar = () => {
  return (
    <div className=" flex gap-5 bg-gray-900 p-2 items-center justify-between ">
      <div className=" flex gap-4   text-white">
        <VscVscode size={25} color="cyan" />
        <span className="">File</span>
        <span className="">Edit</span>
        <span className="">Selected</span>
        <span className="">View</span>
        <span className="">Go</span>
        <span className="">Run</span>
        <span className="">Terminal</span>
        <span className="">Help</span>
      </div>
      <div className=" flex ">
        <div className="flex gap-2">
          <GoArrowLeft size={23} color="white" />
          <GoArrowRight size={23} color="white" />
        </div>

        <div className="w-4/7 border border-gray-500 ">
          <input
            type="text"
            placeholder="Search"
            className=" flex-1 mx-4 bg-transparent outline-none text-[#c5c5c5] placeholder:text-[#9da5b4] text-sm"
          />
        </div>
      </div>
      <div className=" flex gap-4">
        <div className="flex gap-4 text-gray-300 text-2xl">
            <RiLayoutGridLine/>
          <RiLayoutLeftLine/>
          <RiLayoutBottomLine />
          < RiLayoutRightLine />
        </div>
        <FiMinus size={24} color=" white" />
       <MdOutlineClose size={24} color=" white"/>
      </div>
    </div>
  );
};

export default SearchBar;
