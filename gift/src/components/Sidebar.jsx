// import { useContext, useState } from "react";
// import { FaMessage, FaPlus, FaQuestion } from "react-icons/fa6";
// import { IoMenu, IoSettings } from "react-icons/io5";
// import { MdHistory } from "react-icons/md";
// import { Context } from "../context/Context";

// const Sidebar = () => {
//   const [extended, setExtended] = useState(false);
//   const { onSent, prevPrompts, setRecentPrompt, newChat } = useContext(Context);

//   const loadPrompt = async (prompt) => {
//     setRecentPrompt(prompt);

//     await onSent(prompt);
//   };

//   return (
//     <div className="min-h-screen inline-flex flex-col justify-between bg-[#e4e7eb] py-[25px] px-[15px]">
//       <div>
//         <IoMenu
//           onClick={() => setExtended(!extended)}
//           className="text-2xl block cursor-pointer"
//         />

//         <div
//           onClick={() => newChat()}
//           className="mt-[10px] inline-flex items-center gap-[10px] py-[10px] px-[15px] text-[14px] text-gray-500 cursor-pointer bg-gray-300 rounded-full"
//         >
//           <FaPlus className="text-2xl" />

//           {extended && <p>New Chat</p>}
//         </div>

//         {extended && (
//           <div className="flex flex-col animate-fadeIn duration-1000">
//             <p className="mt-7 mb-5">Recent</p>

//             {prevPrompts?.map((item, index) => {
//               return (
//                 <div
//                   onClick={() => loadPrompt(item)}
//                   className="flex items-center gap-2 p-2 pr-10 rounded-[50px] text-slate-700 cursor-pointer hover:bg-gray-300"
//                 >
//                   <FaMessage className="text-2xl" />
//                   <p>{item.slice(0, 18)}...</p>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       <div className="flex flex-col">
//         <div className="flex items-center gap-2 p-2 pr-10 rounded-[50px] text-slate-700 cursor-pointer hover:bg-gray-300">
//           <FaQuestion className="text-2xl" />
//           {extended && <p>Help</p>}
//         </div>

//         <div className="flex items-center gap-2 p-2 pr-10 rounded-[50px] text-slate-700 cursor-pointer hover:bg-gray-300">
//           <MdHistory className="text-2xl" />
//           {extended && <p>Activity</p>}
//         </div>

//         <div className="flex items-center gap-2 p-2 pr-10 rounded-[50px] text-slate-700 cursor-pointer hover:bg-gray-300">
//           <IoSettings className="text-2xl" />
//           {extended && <p>Settings</p>}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

import { useContext, useState } from "react";
import { FaMessage, FaPlus, FaQuestion } from "react-icons/fa6";
import { IoMenu, IoSettings } from "react-icons/io5";
import { MdHistory } from "react-icons/md";
import { Context } from "../context/Context";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);
  const { onSent, prevPrompts, setRecentPrompt, newChat } = useContext(Context);

  const loadPrompt = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };

  return (
    <div className="min-h-screen inline-flex flex-col justify-between bg-[#1E293B] py-5 px-3">
      <div>
        <IoMenu
          onClick={() => setExtended(!extended)}
          className="text-2xl text-white cursor-pointer hover:text-[#2DD4BF] transition-colors"
        />
        <div
          onClick={() => newChat()}
          className="mt-4 inline-flex items-center gap-2 py-2 px-3 text-sm text-white bg-[#2D3748] rounded-full cursor-pointer hover:bg-[#E11D48] transition-colors"
        >
          <FaPlus className="text-xl" />
          {extended && <p className="font-inter">New Chat</p>}
        </div>

        {extended && (
          <div className="flex flex-col mt-6 animate-fadeIn">
            <p className="mb-4 text-[#A1A1AA] font-inter text-sm">Recent</p>
            {prevPrompts?.map((item, index) => (
              <div
                key={index}
                onClick={() => loadPrompt(item)}
                className="flex items-center gap-2 p-2 rounded-full text-[#E5E7EB] cursor-pointer hover:bg-[#2D3748] transition-colors"
              >
                <FaMessage className="text-xl text-[#2DD4BF]" />
                <p className="font-inter text-sm">{item.slice(0, 18)}...</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-2 p-2 rounded-full text-[#E5E7EB] cursor-pointer hover:bg-[#2D3748] transition-colors">
          <FaQuestion className="text-xl text-[#2DD4BF]" />
          {extended && <p className="font-inter text-sm">Help</p>}
        </div>
        <div className="flex items-center gap-2 p-2 rounded-full text-[#E5E7EB] cursor-pointer hover:bg-[#2D3748] transition-colors">
          <MdHistory className="text-xl text-[#2DD4BF]" />
          {extended && <p className="font-inter text-sm">Activity</p>}
        </div>
        <div className="flex items-center gap-2 p-2 rounded-full text-[#E5E7EB] cursor-pointer hover:bg-[#2D3748] transition-colors">
          <IoSettings className="text-xl text-[#2DD4BF]" />
          {extended && <p className="font-inter text-sm">Settings</p>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
