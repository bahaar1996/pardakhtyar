import { BmiLogo } from "@/assets/images";
import { HamIcon } from "@/assets/icons";

const Header = () => {
  return (
    <div dir="ltr" className="flex items-center justify-center h-17.5">
      <div className=" flex items-center justify-center p-[10px] border border-[#E5E7EB] rounded-[8px]">
        <HamIcon className="w-[30px] h-[30px]  " />
      </div>
      <div className="flex justify-center items-center grow gap-1 pr-10">
        <BmiLogo className="w-8 h-8" />
        <p className="w-[115px] h-[29px] text-[18px] font-bold">Pardakhtyar</p>
      </div>
    </div>
  );
};

export default Header;
