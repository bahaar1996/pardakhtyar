import React, { useState } from "react";
import { FacilitiesIcon } from "../../assets/icons";

type SheetFacilities = {
  showFacilities: boolean;
  handleCloseFacilities: () => void;
};
const BottomSheetFacilities = ({
  showFacilities,
  handleCloseFacilities,
}: SheetFacilities) => {
  const [facilitiesValue, setFacilitiesValue] = useState({
    nationalCode: "",
    facilityNumber: "",
  });

  const isEmptyValue =
    facilitiesValue.nationalCode.trim() === "" ||
    facilitiesValue.facilityNumber.trim() === "";
  const isEmptyNationalCode = facilitiesValue.nationalCode.trim() === "";
  const isEmptyFacilityNumber = facilitiesValue.facilityNumber.trim() === "";

  const onChangeFacilityValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFacilitiesValue((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black-33 z-40 flex items-end justify-center">
      <div
        className={`bg-paperWhite min-h-8 rounded-t-xl w-full py-6 ${
          showFacilities ? " animate-slide-up" : " animate-slide-down"
        }`}
      >
        <div className="relative w-full h-16  flex items-center py-6">
          <div className="absolute left-0 right-0 h-8 bg-yellow-100-custom" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-12 h-12 rounded-full bg-linear-to-br from-yellow-400-custom to-yellow-300-custom flex items-center justify-center shadow-md">
              <div className="w-4.75 h-4.75">
                <FacilitiesIcon />
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col pb-2.5 px-4 gap-3">
          <div className="flex justify-center items-center text-slate-800 text-[14px] font-bold">
            افزودن تسهیلات دیگران
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-slate-500 font-medium text-[12px]">
              کد ملی
            </span>
            <div
              className={`${
                isEmptyNationalCode ? "border-slate-400" : "border-blue-light"
              } flex items-center border  py-1 rounded-xl px-3.5`}
            >
              <input
                name="nationalCode"
                placeholder={`${
                  isEmptyNationalCode
                    ? "لطفا کد ملی شخص مورد نظر را وارد نمایید"
                    : ""
                }`}
                value={facilitiesValue.nationalCode}
                onChange={(e) => onChangeFacilityValue(e)}
                type="text"
                className="border-none bg-transparent w-full outline-none h-12
                         placeholder:text-slate-400
                           placeholder:text-[12px]
                           placeholder:font-medium"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-slate-500 font-medium text-[12px]">
              شماره تسهیلات
            </span>
            <div
              className={`${
                isEmptyFacilityNumber ? "border-slate-400" : "border-blue-light"
              } flex items-center border  py-1 rounded-xl px-3.5`}
            >
              <input
                name="facilityNumber"
                placeholder={`${
                  isEmptyFacilityNumber
                    ? "لطفا شماره تسهیلات را وارد نمایید"
                    : ""
                }`}
                value={facilitiesValue.facilityNumber}
                onChange={(e) => onChangeFacilityValue(e)}
                type="text"
                className="border-none bg-transparent w-full outline-none h-12
                         placeholder:text-slate-400
                           placeholder:text-[12px]
                           placeholder:font-medium"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-3 pb-4 px-4">
          <button
            className={`${
              isEmptyValue ? "bg-slate-200" : "bg-blue-500-custom"
            } flex justify-center items-center rounded-md py-2 px-4 h-10.75 cursor-pointer text-paperWhite text-[14px] font-medium`}
            disabled={isEmptyValue}
          >
            پرداخت
          </button>
          <button
            onClick={handleCloseFacilities}
            className="flex justify-center items-center cursor-pointer border border-gray-250 rounded-md py-2 px-4 h-10.75 text-blue-light font-medium text-[14px]"
          >
            بازگشت
          </button>
        </div>
      </div>
    </div>
  );
};

export default BottomSheetFacilities;
