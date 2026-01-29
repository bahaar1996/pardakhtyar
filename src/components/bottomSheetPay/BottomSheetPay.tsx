import React, { useState } from "react";
import { PaymentIcon, RialDark } from "../../assets/icons";
import { rialToTomanWords, separateRial } from "../../utils/utils";

type TBottomSheetPay = {
  showSheetPay: boolean;
  handleClose: () => void;
};
const BottomSheetPay = ({ showSheetPay, handleClose }: TBottomSheetPay) => {
  const [payValue, setPayValue] = useState("");
  const isEmptyValue = payValue.trim() === "";

  const onChangePayValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = separateRial(e.target.value);
    setPayValue(value);
  };

  return (
    <div className="fixed inset-0 bg-black-33 z-40 flex items-end justify-center">
      <div
        className={`bg-paperWhite min-h-140 rounded-t-xl w-full py-6 ${
          showSheetPay ? " animate-slide-up" : " animate-slide-down"
        }`}
      >
        <div className="relative w-full h-16  flex items-center py-6">
          <div className="absolute left-0 right-0 h-8 bg-[#ECFDF5]" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-12 h-12 rounded-full bg-linear-to-br from-green-400-custom to-green-700-custom flex items-center justify-center shadow-md">
              <div className="w-4.75 h-4.75">
                <PaymentIcon />
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col pb-2.5 px-4">
          <div className="text-slate-800 text-[14px] font-bold text-center">
            پرداخت تسهیلات
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              مبلغ قسط
            </span>
            <div className="flex justify-center items-center">
              <span className="text-slate-800 text-[12px] font-bold">
                42,792,000
              </span>
              <RialDark className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              مانده بدهی سررسید شده
            </span>
            <div className="flex justify-center items-center">
              <span className="text-slate-800 text-[12px] font-bold">
                42,792,000
              </span>
              <RialDark className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              نام صاحب تسهیلات
            </span>
            <span className="text-slate-800 text-[12px] font-bold">
              ملیکا ابوالحسنی مراکشی
            </span>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 mb-5.75">
            <span className="text-[12px] text-slate-500 font-medium">
              تاریخ سررسید
            </span>
            <span className="text-slate-800 text-[12px] font-bold">
              1404.04.11
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-slate-500 font-medium text-[12px]">
              مبلغ پرداختی
            </span>
            <div
              className={`${
                isEmptyValue ? "border-slate-400" : "border-blue-light"
              } flex items-center border  py-1 rounded-xl px-3.5`}
            >
              <input
                placeholder={`${
                  isEmptyValue && "لطفا مبلغ پرداختی را وارد نمایید"
                }`}
                value={payValue}
                onChange={(e) => onChangePayValue(e)}
                type="text"
                className="border-none bg-transparent w-full outline-none h-12
                 placeholder:text-slate-400
                   placeholder:text-[12px]
                   placeholder:font-medium"
              />
              <RialDark className="w-4.5 h-4.5" />
            </div>
            <span className="min-h-4.25 block text-[10px] text-slate-800">
              {payValue ? rialToTomanWords(payValue) : ""}
            </span>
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
            onClick={handleClose}
            className="flex justify-center items-center cursor-pointer border border-gray-250 rounded-md py-2 px-4 h-10.75 text-blue-light font-medium text-[14px]"
          >
            بازگشت
          </button>
        </div>
      </div>
    </div>
  );
};

export default BottomSheetPay;
