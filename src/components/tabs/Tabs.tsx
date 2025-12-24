import { useState } from "react";
import { SwitchTabs } from "../../utils/consts";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState(SwitchTabs.all);
  return (
    <>
      <div className="flex w-full justify-around bg-[#FFFFFF] mt-2.5 pr-[14px] pl-[16px] py-[15px] gap-[5px] rounded-[5px]">
        <div
          onClick={() => setActiveTab(SwitchTabs.all)}
          className={`flex justify-center items-center rounded-[8px] w-[96px] h-[40px] ${
            activeTab === SwitchTabs.all ? "bg-[#DBEAFE]" : "bg-[#FFFFFF]"
          }`}
        >
          <span className="text-[#334155] text-[14px] font-medium">همه</span>
        </div>
        <div
          onClick={() => setActiveTab(SwitchTabs.current)}
          className={`flex justify-center items-center rounded-[8px] w-[96px] h-[40px] ${
            activeTab === SwitchTabs.current ? "bg-[#DBEAFE]" : "bg-[#FFFFFF]"
          }`}
        >
          <span className="text-[#334155] text-[14px] font-medium">جاری</span>
        </div>
        <div
          onClick={() => setActiveTab(SwitchTabs.cleared)}
          className={`flex justify-center items-center rounded-[8px] w-[96px] h-[40px] ${
            activeTab === SwitchTabs.cleared ? "bg-[#DBEAFE]" : "bg-[#FFFFFF]"
          }`}
        >
          <span className="text-[#334155] text-[14px] font-medium">
            تسویه شده
          </span>
        </div>
      </div>
      <div className="border-b border-[#E2E8F0] my-[16px]"></div>
    </>
  );
};

export default Tabs;
