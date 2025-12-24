import { UserIcon, UsersIcon } from "../../assets/icons";

const Footer = () => {
  return (
    <div className="flex justify-around gap-2 fixed bottom-0 right-0 left-0 bg-[#FFFFFF] border-t border-[#E5E7EB]">
      <div className="flex flex-col items-center pt-3 pb-4">
        <UserIcon className="w-6 h-6" />
        <span className="text-[12px] text-[#475569]">وام های من</span>
      </div>
      <div className="flex flex-col items-center pt-3 pb-4">
        <UsersIcon className="w-6 h-6" />
        <span className="text-[12px] text-[#475569]">وام های دیگران</span>
      </div>
    </div>
  );
};

export default Footer;
