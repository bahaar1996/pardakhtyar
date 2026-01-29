import type { Dispatch, SetStateAction } from "react";
import {
  OtherLoans,
  UserClickIcon,
  UserIcon,
  UsersIcon,
} from "../../assets/icons";
import { Loans, SwitchTabs } from "../../utils/consts";
import { useNavigate } from "react-router";

type TFooter = {
  activeLoan: string;
};
const Footer = ({ activeLoan }: TFooter) => {
  const navigate = useNavigate();
  return (
    <div className="flex justify-around gap-2 fixed bottom-0 left-0 right-0 bg-paperWhite border-t border-gray-300">
      <button
        className="flex flex-col items-center pt-3 pb-4 cursor-pointer"
        onClick={() => navigate(`/${Loans.myLoans}`)}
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
        onClick={() => navigate(`/${Loans.otherLoans}`)}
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
