import { EditIcon } from "../../assets/icons";
import { ProfileImg } from "../../assets/images";

const Profile = () => {
  return (
    <div className="flex items-center justify-center bg-paperWhite py-3.75 px-4 gap-2 rounded-[5px]">
      <div className="flex justify-center items-center pb-2.5">
        <img src={ProfileImg} className=" w-15 h-15 rounded-md" />
      </div>
      <div className="flex w-full flex-col">
        <div className="flex justify-between items-center border-b  border-gray-50-custom pb-2.5 ">
          <p className="font-medium text-[14px] text-slate-800">
            ملیکا ابولحسنی مراکشی
          </p>
          <div className="rounded-full bg-[#FFE6D5] flex px-2 py-[0.5px]">
            <span className="text-[8px] font-medium text-orange-500-custom px-2 py-2.5">
              بام
            </span>
          </div>
        </div>
        <div className="flex justify-between w-full pt-2">
          <p className="flex items-start text-slate-500 text-[10px]">
            09193977717
          </p>
          <div className="flex items-center justify-center w-8 h-8">
            <EditIcon />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
