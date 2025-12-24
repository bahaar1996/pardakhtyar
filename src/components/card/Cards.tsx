import { RialIcon } from "../../assets/icons";
import { ProgressCircle } from "../../ui/progressCircle/ProgressCircle";

type TCards = {
  outStandingDept?: boolean | null;
  percent: number;
};
const Cards = ({ outStandingDept, percent }: TCards) => {
  return (
    <div className="bg-[#FFFFFF] border border-[#E5E7EB] p-[12px] rounded-[12px]">
      <div className="flex w-full mb-3">
        <div className="flex items-center justify-center py-[5px]">
          <ProgressCircle
            percent={percent}
            outStandingDept={outStandingDept ? true : false}
          />
        </div>
        <div className="flex flex-col grow pr-2 py-2 gap-2">
          <p className="text-[10px] text-[#64748B]">صاحب تسهیلات:</p>
          <p className="font-medium text-[14px] text-[#334155] whitespace-nowrap">
            ملیکا ابولحسنی مراکشی
          </p>
        </div>
        <div className="flex gap-2.5 ">
          {outStandingDept && (
            <div className="flex justify-center pt-0.75 gap-1.25">
              <span className="text-[#C5171E] font-bold text-[10px] whitespace-nowrap">
                بدهي معوقه
              </span>
              <div className="w-[10.58px] h-[10.58px] rounded-full bg-[#C5171E] ring-4 ring-[#F9B3B6] mt-0.5"></div>
            </div>
          )}
          <div className="flex justify-center items-center bg-[#F0FDF4] py-2.5 px-2 rounded-full w-[49px] h-[18px]">
            <span className="text-[#10B981] text-[12px] font-medium ">
              مرابحه
            </span>
          </div>
        </div>
      </div>
      <div className="flex justify-between border-b border-[#F1F5F9] pb-[12px]">
        <div className="flex flex-col gap-2 justify-between">
          <span className="text-[#64748B] font-normal text-[10px]">
            شماره تسهیلات:
          </span>
          <span className="text-[#64748B] font-normal text-[10px]">
            مبلغ تسهیلات:
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-[#475569] text-[12px]">1000603756245</span>
          <div className="flex justify-center items-center">
            <span className="text-[#3B72F6] text-[12px] font-bold">
              200,000,000
            </span>
            <RialIcon className="w-[18px] h-[18px]" />
          </div>
        </div>
      </div>
      <div className="flex justify-between gap-2 w-full pt-[12px]">
        <a
          href="#"
          className="flex justify-center items-center bg-[#3B72F6] py-2 px-4 rounded-[6px] w-[148px] h-[32px]"
        >
          <span className="text-[#FFFFFF] font-medium text-[14px]">پرداخت</span>
        </a>
        <a
          href="#"
          className="flex justify-center items-center py-2 px-4 rounded-[6px] w-[148px] h-[32px] border border-[#EBEBEB]"
        >
          <span>جزئیات</span>
        </a>
      </div>
    </div>
  );
};

export default Cards;

//   <ProgressCircle percent={60} outStandingDept />
