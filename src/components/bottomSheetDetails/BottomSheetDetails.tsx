import { DetailsIcon, RialDark } from "../../assets/icons";

type SheetDetails = {
  showSheetDetails: boolean;
  handleCloseDetails: () => void;
};
const BottomSheetDetails = ({
  showSheetDetails,
  handleCloseDetails,
}: SheetDetails) => {
  return (
    <div className="fixed inset-0 bg-black-33 z-50 flex items-end ">
      <div
        className={`bg-paperWhite rounded-t-xl w-full py-6  overflow-y-auto min-h-190  max-h-190 ${
          showSheetDetails ? " animate-slide-up" : " animate-slide-down"
        } `}
      >
        <div className="relative w-full h-16  flex items-center py-6">
          <div className="absolute left-0 right-0 h-8 bg-blue-50-custom" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-12 h-12 rounded-full bg-linear-to-br from-blue-400-custom to-blue-500-custom flex items-center justify-center shadow-md">
              <div className="w-4.75 h-4.75">
                <DetailsIcon />
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col py-6 px-4">
          <div className="flex justify-center items-center text-slate-800 text-[14px] font-bold">
            خلاصه وضعیت تسهیلات
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              کل مانده بدهی قرارداد
            </span>
            <div className="flex justify-center items-center">
              <span className="text-slate-800 text-[12px] font-bold">
                119,213,000
              </span>
              <RialDark className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              مبلغ اصل وصول شده تاکنون
            </span>
            <div className="flex justify-center items-center">
              <span className="text-slate-800 text-[12px] font-bold">
                81,887,000
              </span>
              <RialDark className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              مبلغ سود / کارمزد وصول شده تاکنون
            </span>
            <div className="flex justify-center items-center">
              <span className="text-slate-800 text-[12px] font-bold">
                1,050,000
              </span>
              <RialDark className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              مبلغ جریمه وصول شده تاکنون
            </span>
            <div className="flex justify-center items-center">
              <span className="text-slate-800 text-[12px] font-bold">
                298,040
              </span>
              <RialDark className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5">
            <span className="text-[12px] text-slate-500 font-medium">
              ماندهبدهی سررسید شده
            </span>
            <div className="flex justify-center items-center">
              <span className="text-slate-800 text-[12px] font-bold">
                42,792,000
              </span>
              <RialDark className="w-4.5 h-4.5" />
            </div>
          </div>
        </div>
        <div className="flex flex-col py-6 px-4 mb-11">
          <div className="flex justify-center items-center text-slate-800 text-[14px] font-bold">
            جزئیات تسهیلات
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              شماره تسهیلات
            </span>
            <span className="text-slate-800 text-[12px] font-bold">
              1000603756245
            </span>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              نام صاحب تسهیلات
            </span>
            <span className="text-slate-800 text-[12px] font-bold">
              ملیکا ابوالحسنی مراکشی
            </span>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              مبلغ کل تسهیلات
            </span>
            <div className="flex justify-center items-center">
              <span className="text-slate-800 text-[12px] font-bold">
                200,000,000
              </span>
              <RialDark className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              شماره حساب دریافت تسهیلات
            </span>
            <span className="text-slate-800 text-[12px] font-bold">
              04521345678954
            </span>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              تاریخ اعطای تسهیلات
            </span>
            <span className="text-slate-800 text-[12px] font-bold">
              1404.04.11
            </span>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              تاریخ سررسید قسط جاری
            </span>
            <span className="text-slate-800 text-[12px] font-bold">
              1404.08.11
            </span>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              تاریخ سررسید آخرین قسط
            </span>
            <span className="text-slate-800 text-[12px] font-bold">
              1406.04.11
            </span>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5 border-b border-gray-100">
            <span className="text-[12px] text-slate-500 font-medium">
              تعداد کل اقساط
            </span>
            <span className="text-slate-800 text-[12px] font-bold">24</span>
          </div>
          <div className="flex justify-between items-center h-9.25 py-1.5">
            <span className="text-[12px] text-slate-500 font-medium">
              تعداد اقساط پرداخت شده
            </span>
            <span className="text-slate-800 text-[12px] font-bold">5</span>
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 pt-3 pb-4 px-4 border-t border-gray-300 bg-paperWhite h-20.25">
        <button
          onClick={handleCloseDetails}
          className="flex justify-center items-center w-full cursor-pointer border border-gray-250 rounded-md gap-8 h-10.75 text-blue-light font-medium text-[14px]"
        >
          بازگشت
        </button>
      </div>
    </div>
  );
};

export default BottomSheetDetails;
