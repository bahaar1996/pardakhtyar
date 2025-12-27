import type { Dispatch, SetStateAction } from "react";
import {
  OtherLoans,
  UserClickIcon,
  UserIcon,
  UsersIcon,
} from "../../assets/icons";
import { Loans, SwitchTabs } from "../../utils/consts";

type TFooter = {
  activeLoan: string;
  setActiveLoan: Dispatch<SetStateAction<Loans>>;
  setActiveTab: Dispatch<SetStateAction<SwitchTabs>>;
};
const Footer = ({ activeLoan, setActiveLoan, setActiveTab }: TFooter) => {
  const handleTabs = (tab: string) => {
    if (tab === Loans.myLoans) {
      setActiveLoan(Loans.myLoans);
    } else if (tab === Loans.otherLoans) {
      setActiveLoan(Loans.otherLoans);
    }
    setActiveTab(SwitchTabs.all);
  };

  return (
    <div className="flex justify-around gap-2 fixed bottom-0 right-0 left-0 bg-white border-t border-gray-300">
      <button
        className="flex flex-col items-center pt-3 pb-4 cursor-pointer"
        onClick={() => handleTabs(Loans.myLoans)}
      >
        {activeLoan === Loans.myLoans ? (
          <div className="py-1 px-5 bg-blue-100-custom rounded-2xl">
            <UserClickIcon className="w-6 h-6 " />
          </div>
        ) : (
          <div className="py-1 px-5">
            <UserIcon className="w-6 h-6" />
          </div>
        )}
        <span className="text-[12px] text-slate-700 font-medium">
          وام های من
        </span>
      </button>
      <button
        className="flex flex-col items-center pt-3 pb-4 cursor-pointer"
        onClick={() => handleTabs(Loans.otherLoans)}
      >
        {activeLoan === Loans.otherLoans ? (
          <div className="py-1 px-5 bg-blue-100-custom rounded-2xl">
            <OtherLoans className="w-6 h-6 " />
          </div>
        ) : (
          <div className="py-1 px-5">
            <UsersIcon className="w-6 h-6" />
          </div>
        )}
        <span className="text-[12px] text-slate-700 font-medium">
          وام های دیگران
        </span>
      </button>
    </div>
  );
};

export default Footer;
