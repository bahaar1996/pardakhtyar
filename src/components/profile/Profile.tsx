import React from "react";
import { ProfileImg } from "../../assets/images";
import { EditIcon } from "../../assets/icons";

const Profile = () => {
  return (
    <div className="flex items-center justify-center bg-[#FFFFFF] py-[15px] px-[16px] gap-2 rounded-[5px]">
      <div className="flex justify-center items-center pb-[10px]">
        <img src={ProfileImg} className=" w-[60px] h-[60px] rounded-[6px]" />
      </div>
      <div className="flex w-full flex-col">
        <div className="flex justify-between items-center border-b  border-[#F4F4F4] pb-[10px] ">
          <p className="font-medium text-[14px] text-[#334155]">
            ملیکا ابولحسنی مراکشی
          </p>
          <div className="rounded-full bg-[#FFE6D5] flex px-2 py-[0.5px]">
            <span className="text-[8px] font-medium text-[#FF6400] px-2 py-2.5">
              بام
            </span>
          </div>
        </div>
        <div className="flex justify-between w-full pt-[8px]">
          <div>
            <p className="flex items-start text-[#64748B] text-[10px]">
              09193977717
            </p>
          </div>
          <div className="flex items-center justify-center w-[32px] h-[32px]">
            <EditIcon />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
