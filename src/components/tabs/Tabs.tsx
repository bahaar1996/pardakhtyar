import type { Dispatch, SetStateAction } from "react";
import { SwitchTabs } from "../../utils/consts";

type TTabs = {
  activeTab: string;
  setActiveTab: Dispatch<SetStateAction<SwitchTabs>>;
};
const Tabs = ({ activeTab, setActiveTab }: TTabs) => {
  return (
    <>
      <div className="flex w-full justify-around bg-white mt-2.5 pr-3.5 pl-4 py-3.75 gap-1.25 rounded-[5px]">
        <button
          onClick={() => setActiveTab(SwitchTabs.all)}
          className={`text-slate-800 text-[14px] font-medium flex justify-center items-center rounded-lg w-24 h-10 cursor-pointer ${
            activeTab === SwitchTabs.all ? "bg-blue-100-custom" : "bg-white"
          }`}
        >
          همه
        </button>
        <button
          onClick={() => setActiveTab(SwitchTabs.current)}
          className={`text-slate-800 text-[14px] font-medium flex justify-center items-center rounded-lg w-24 h-10 cursor-pointer ${
            activeTab === SwitchTabs.current ? "bg-blue-100-custom" : "bg-white"
          }`}
        >
          جاری
        </button>
        <button
          onClick={() => setActiveTab(SwitchTabs.cleared)}
          className={`text-slate-800 text-[14px] font-medium flex justify-center items-center rounded-lg w-24 h-10 cursor-pointer ${
            activeTab === SwitchTabs.cleared ? "bg-blue-100-custom" : "bg-white"
          }`}
        >
          تسویه شده
        </button>
      </div>
      <div className="border-b border-slate-200-custom my-4"></div>
    </>
  );
};

export default Tabs;
