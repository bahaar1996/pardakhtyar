import { useState } from "react";
import { RialIcon } from "../../assets/icons";
import { ProgressCircle } from "../../ui/progressCircle/ProgressCircle";
import { SwitchTabs } from "../../utils/consts";
import BottomSheetPay from "../bottomSheetPay/BottomSheetPay";
import BottomSheetDetails from "../bottomSheetDetails/BottomSheetDetails";
import DetailsButton from "../../ui/detailsButton/DetailsButton";

type TCard = {
  outStandingDept?: boolean | null;
  percent: number;
  activeTab?: string;
};
const Card = ({ outStandingDept, percent, activeTab }: TCard) => {
  const [isPayVisible, setIsPayVisivle] = useState<boolean>(false);
  const [showSheetPay, setShowSheetPay] = useState<boolean>(false);

  const [isDetailsVisible, setISDetialsVisible] = useState<boolean>(false);
  const [showSheetDetails, setShowSheetDetails] = useState<boolean>(false);
  const handleOpen = () => {
    setIsPayVisivle(true);
    setShowSheetPay(true);
  };
  const handleClose = () => {
    setShowSheetPay(false);
    setTimeout(() => setIsPayVisivle(false), 350);
  };

  const handleOpenDetails = () => {
    setISDetialsVisible(true);
    setShowSheetDetails(true);
  };

  const handleCloseDetails = () => {
    setShowSheetDetails(false);
    setTimeout(() => setISDetialsVisible(false), 350);
  };
  return (
    <>
      <div className="bg-paperWhite border border-gray-300 p-3 rounded-xl">
        <div className="flex w-full mb-3">
          <div className="flex items-center justify-center py-[5px]">
            <ProgressCircle
              percent={percent}
              outStandingDept={outStandingDept ? true : false}
            />
          </div>
          <div className="flex flex-col grow pr-2 py-2 gap-2">
            <p className="text-[10px] text-slate-500">صاحب تسهیلات:</p>
            <p className="font-medium text-[14px] text-slate-800 whitespace-nowrap">
              ملیکا ابولحسنی مراکشی
            </p>
          </div>
          <div className="flex gap-2.5 ">
            {outStandingDept && (
              <div className="flex justify-center pt-0.75 gap-[5px] text-red-600-custom font-bold text-[10px] whitespace-nowrap">
                بدهي معوقه
                <div className="w-[6.21px] h-[6.21px] rounded-full bg-red-600-custom ring-3 ring-[#F9B3B6] mt-1"></div>
              </div>
            )}
            <div className="flex justify-center items-center bg-green-50 py-2.5 px-2 rounded-full w-12.25 h-4.5 text-green-500-custom text-[12px] font-medium">
              مرابحه
            </div>
          </div>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-3">
          <div className="flex flex-col gap-2 justify-between">
            <span className="text-slate-500 font-normal text-[10px]">
              شماره تسهیلات:
            </span>
            <span className="text-slate-500 font-normal text-[10px]">
              مبلغ تسهیلات:
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-slate-700 text-[12px]">1000603756245</span>
            <div className="flex justify-center items-center">
              <span className="text-blue-500-custom text-[12px] font-bold">
                200,000,000
              </span>
              <RialIcon className="w-4.5 h-4.5" />
            </div>
          </div>
        </div>
        {activeTab == SwitchTabs.cleared ? (
          <div className="pt-3 ">
            <DetailsButton
              handleOpenDetails={handleOpenDetails}
              width={"w-full"}
              variant="outline"
            >
              جزئیات
            </DetailsButton>
          </div>
        ) : (
          <div className="flex justify-between gap-2 w-full pt-3">
            <button
              onClick={handleOpen}
              className={`${
                outStandingDept ? "bg-red-600-custom" : "bg-blue-500-custom"
              } flex justify-center items-center py-2 px-4 rounded-md w-37 h-8 cursor-pointer text-paperWhite font-medium text-[14px]`}
            >
              پرداخت
            </button>
            <DetailsButton
              handleOpenDetails={handleOpenDetails}
              width={"w-37"}
              variant="outline"
            >
              جزئیات
            </DetailsButton>
          </div>
        )}
      </div>
      {isPayVisible && (
        <BottomSheetPay showSheetPay={showSheetPay} handleClose={handleClose} />
      )}
      {isDetailsVisible && (
        <BottomSheetDetails
          showSheetDetails={showSheetDetails}
          handleCloseDetails={handleCloseDetails}
        />
      )}
    </>
  );
};

export default Card;
