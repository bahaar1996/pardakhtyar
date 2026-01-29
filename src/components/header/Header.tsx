import { HamIcon } from "../../assets/icons";
import { BmiLogo } from "../../assets/images";

const Header = () => {
  return (
    <div dir="ltr" className="flex items-center justify-center h-17.5">
      <div className=" flex items-center justify-center p-2.5 border border-gray-300 rounded-lg">
        <HamIcon className="w-7.5 h-7.5  " />
      </div>
      <div className="flex justify-center items-center grow gap-1 pr-10">
        <BmiLogo className="w-8 h-8" />
        <p className="w-28.75 h-7.25 text-[18px] font-bold">Pardakhtyar</p>
      </div>
    </div>
  );
};

export default Header;
