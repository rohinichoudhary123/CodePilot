import React from "react";
import { RiExpandLeftRightLine } from "react-icons/ri";
import { MdOutlineRocketLaunch } from "react-icons/md";
import { LuUnplug } from "react-icons/lu";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { IoWarningOutline } from "react-icons/io5";
import { GiBrutalHelm } from "react-icons/gi";
import { RiBroadcastLine } from "react-icons/ri";
import { IoMdNotificationsOutline } from "react-icons/io"

const Footer = () => {
  return (
    <div className="bg-gray-900   pb-3    text-white     flex items-center justify-between ">
      <div className="flex gap-4    items-center justify-center">
        <RiExpandLeftRightLine size={20} />
        <div className="  flex gap-1">
          <MdOutlineRocketLaunch />
          <LuUnplug />
          <p className="text-xs">Launchapad</p>
        </div>

        <div className="flex gap-2 ">
          <div className="flex items-center justify-center">
            <IoIosCloseCircleOutline />
            <span className="text-sm">0</span>
          </div>
          <div className="flex  items-center justify-center">
            <IoWarningOutline />
            <span className="text-sm">0</span>
          </div>
        </div>
      </div>
      <div className=" flex gap-4">
        <GiBrutalHelm />
        <div className="flex gap-1 items-center justify-center">
            <RiBroadcastLine/>
            <p className="text-xs">Go live</p>
        </div>
        <IoMdNotificationsOutline/>
      </div>
    </div>
  );
};

export default Footer;
