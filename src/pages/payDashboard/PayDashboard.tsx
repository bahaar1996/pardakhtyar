import { useState } from "react";
import Footer from "../../components/footer/Footer";
import Header from "../../components/header/Header";
import Profile from "../../components/profile/Profile";
import Tabs from "../../components/tabs/Tabs";
import { Loans, SwitchTabs } from "../../utils/consts";
import Card from "../../components/card/Card";
import { AddIcon } from "../../assets/icons";
import BottomSheetFacilities from "../../components/bottomSheetFacilities/BottomSheetFacilities";
import { useLocation } from "react-router";

const PayDashboard = () => {
  const [activeTab, setActiveTab] = useState(SwitchTabs.all);
  // const [activeLoan, setActiveLoan] = useState(Loans.myLoans);
  const [isVisivleFacilities, setIsVisivleFacilities] = useState(false);
  const [showFacilities, setShowFacilities] = useState(false);
  const location = useLocation();
  const activeLoan =
    location.pathname === `/${Loans.otherLoans}`
      ? Loans.otherLoans
      : Loans.myLoans;
  const handleOpenFacilities = () => {
    setShowFacilities(true);
    setIsVisivleFacilities(true);
  };

  const handleCloseFacilities = () => {
    setShowFacilities(false);
    setTimeout(() => {
      setIsVisivleFacilities(false);
    }, 350);
  };
  return (
    <div className="p-4 max-w-[360px] w-full mx-auto">
      <Header />
      <Profile />
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="border-b border-slate-200-custom my-4"></div>
      {activeLoan === Loans.myLoans && (
        <div className="mb-15">
          {activeTab === SwitchTabs.all && (
            <div className="flex flex-col gap-2.5">
              <Card percent={60} />
              <Card outStandingDept percent={60} />
              <Card percent={100} />
            </div>
          )}
          {activeTab === SwitchTabs.current && (
            <div className="flex flex-col gap-2.5">
              <Card percent={60} />
              <Card outStandingDept percent={60} />
              <Card percent={60} />
            </div>
          )}
          {activeTab === SwitchTabs.cleared && (
            <div className="flex flex-col gap-2.5">
              <Card percent={100} activeTab={activeTab} />
              <Card percent={100} activeTab={activeTab} />
              <Card percent={100} activeTab={activeTab} />
            </div>
          )}
        </div>
      )}
      {activeLoan === Loans.otherLoans && (
        <>
          <div className="mb-15">
            {activeTab === SwitchTabs.all && (
              <div className="flex flex-col gap-2.5">
                <Card percent={60} />
              </div>
            )}
            {activeTab === SwitchTabs.current && (
              <div className="flex flex-col gap-2.5">
                <Card percent={60} />
              </div>
            )}
            {activeTab === SwitchTabs.cleared && (
              <div className="flex flex-col gap-2.5">
                <Card percent={100} activeTab={activeTab} />
              </div>
            )}
          </div>
          <div className="flex justify-center fixed bottom-25 right-0 left-0 gap-2.5">
            <button
              onClick={handleOpenFacilities}
              className="bg-blue-light flex justify-center items-center gap-2.25 rounded-md p-4 shadow-[0px_4px_4px_0px_#00000040]"
            >
              <AddIcon className="w-6 h-6" />
              <span className="text-paperWhite text-[14px] font-medium">
                افزودن تسهیلات دیگران
              </span>
            </button>
          </div>
        </>
      )}
      {isVisivleFacilities && (
        <BottomSheetFacilities
          showFacilities={showFacilities}
          handleCloseFacilities={handleCloseFacilities}
        />
      )}
      <Footer activeLoan={activeLoan} />
    </div>
  );
};

export default PayDashboard;
