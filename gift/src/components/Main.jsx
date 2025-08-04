// import { useContext } from "react";
// import {
//   FaCode,
//   FaCompass,
//   FaLightbulb,
//   FaMicrophone,
//   FaUserCircle,
// } from "react-icons/fa";
// import { FaMessage } from "react-icons/fa6";
// import { IoMdSend } from "react-icons/io";
// import { MdAddPhotoAlternate } from "react-icons/md";
// import geminiLogo from "../assets/images.jpg";
// import { Context } from "../context/Context";

// const MainContent = () => {
//   const {
//     input,
//     setInput,
//     recentPrompt,
//     setRecentPrompt,
//     prevPrompt,
//     setPrevPrompt,
//     showResult,
//     loading,
//     resultData,
//     onSent,
//   } = useContext(Context);

//   return (
//     <div className="flex-1 min-h-screen pb-[15vh] relative">
//       <div className="flex items-center justify-between text-xl p-5 text-slate-700">
//         <p>Gemini</p>
//         <FaUserCircle />
//       </div>

//       <div className="max-w-[900px] mx-auto">
//         {!showResult ? (
//           <>
//             <div className="my-12 text-[56px] text-slate-500 font-semibold p-5">
//               <p>
//                 <span className="bg-gradient-to-r from-[#368ddd] to-[#ff5546] bg-clip-text text-transparent">
//                   Hello, Arya.
//                 </span>
//               </p>

//               <p className="text-slate-400">How can I help you today?</p>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-5">
//               <div className="h-[200px] p-4 bg-gray-200 rounded-lg relative cursor-pointer hover:bg-gray-300">
//                 <p className="text-slate-700 text-lg">
//                   Suggeset top 10 webseries.
//                 </p>

//                 <FaCompass className="text-4xl p-1 absolute bottom-2 right-2" />
//               </div>

//               <div className="h-[200px] p-4 bg-gray-200 rounded-lg relative cursor-pointer hover:bg-gray-300">
//                 <p className="text-slate-700 text-lg">
//                   What is loop in Javascript?
//                 </p>

//                 <FaLightbulb className="text-4xl p-1 absolute bottom-2 right-2" />
//               </div>

//               <div className="h-[200px] p-4 bg-gray-200 rounded-lg relative cursor-pointer hover:bg-gray-300">
//                 <p className="text-slate-700 text-lg">
//                   Who is known as the "Mother of Dragons"?
//                 </p>

//                 <FaMessage className="text-4xl p-1 absolute bottom-2 right-2" />
//               </div>

//               <div className="h-[200px] p-4 bg-gray-200 rounded-lg relative cursor-pointer hover:bg-gray-300">
//                 <p className="text-slate-700 text-lg">
//                   Who sits on the Iron Throne at the end of the series?
//                 </p>

//                 <FaCode className="text-4xl p-1 absolute bottom-2 right-2" />
//               </div>
//             </div>
//           </>
//         ) : (
//           <div className="py-0 px-[5%] max-h-[70vh] overflow-y-scroll scrollbar-hidden">
//             <div className="my-10 mx-0 flex items-center gap-5">
//               <FaUserCircle className="text-3xl" />

//               <p className="text-lg font-[400] leading-[1.8]">{recentPrompt}</p>
//             </div>

//             <div className="flex items-start gap-5">
//               <img src={geminiLogo} alt="" className="w-8 rounded-[50%]" />

//               {loading ? (
//                 <div className="w-full flex flex-col gap-2">
//                   <hr className="rounded-md border-none bg-gray-200 bg-gradient-to-r from-[#81cafe] via-[#ffffff] to-[#81cafe] p-4 animate-scroll-bg" />

//                   <hr className="rounded-md border-none bg-gray-200 bg-gradient-to-r from-[#81cafe] via-[#ffffff] to-[#81cafe] p-4 animate-scroll-bg" />

//                   <hr className="rounded-md border-none bg-gray-200 bg-gradient-to-r from-[#81cafe] via-[#ffffff] to-[#81cafe] p-4 animate-scroll-bg" />
//                 </div>
//               ) : (
//                 <p
//                   dangerouslySetInnerHTML={{ __html: resultData }}
//                   className="text-lg font-[400] leading-[1.8]"
//                 ></p>
//               )}
//             </div>
//           </div>
//         )}

//         <div className="absolute bottom-0 w-full max-w-[900px] px-5 mx-auto mt-5">
//           <div className="flex items-center justify-between gap-20 bg-gray-200 py-2 px-5 rounded-full">
//             <input
//               type="text"
//               placeholder="Enter a prompt here..."
//               className="flex-1 bg-transparent border-none outline-none p-2 text-lg"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//             />

//             <div className="flex gap-4 items-center">
//               <MdAddPhotoAlternate className="text-2xl cursor-pointer" />
//               <FaMicrophone className="text-2xl cursor-pointer" />
//               {input && (
//                 <IoMdSend
//                   onClick={() => onSent()}
//                   className="text-2xl cursor-pointer"
//                 />
//               )}
//             </div>
//           </div>

//           <p className="text-sm my-4 mx-auto text-center font-[500] text-slate-600">
//             Gemini may display inaccurate info, including about people, so
//             double-check its responses.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MainContent;

import { useContext } from "react";
import { FaHeart, FaMicrophone } from "react-icons/fa";
import { MdAddPhotoAlternate } from "react-icons/md";
import backgroundImage from "../assets/fire.png";
import { Context } from "../context/Context";
import Nobu from "./nobu";
import Yuji from "./yuji";
const MainContent = () => {
  const {
    input,
    setInput,
    recentPrompt,
    prevPrompts,
    showResult,
    loading,
    resultData,
    onSent,
    newChat,
  } = useContext(Context);

  return (
    <div
      className="flex-1 min-h-screen pb-[15vh] relative bg-[#F8FAFC]"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="flex items-center justify-between text-xl p-5 text-white">
        <div>
          <p className="font-poppins font-semibold">
            {" "}
            <Yuji />
            Personal ChatGpt
          </p>
        </div>
      </div>

      <div className="max-w-[900px] mx-auto">
        {!showResult ? (
          <>
            <div className="my-12 text-[48px] md:text-[56px] text-[#1E293B] bg-white bg-opacity-30 rounded-xl shadow-sm font-poppins font-semibold p-5 animate-fadeIn">
              <p>
                <span className="bg-gradient-to-r from-[#2DD4BF] to-[#E11D48] bg-clip-text text-transparent">
                  Hey, Nobuuuuuuuu
                </span>
              </p>
              <p className="text-[#6B7280] font-inter text-xl">
                What’s on your mind today?
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-5">
              <div
                className="h-[180px] p-4 bg-white rounded-xl shadow-sm cursor-pointer hover:bg-[#E6F0FA] transition-all"
                onClick={() => onSent("  Jogra korbooo kemneee")}
              >
                <p className="text-[#1E293B] text-lg font-inter">
                  Jogra korbooo kemneee
                </p>
                <FaHeart className="text-2xl text-[#E11D48] absolute bottom-3 right-3" />
              </div>
              <div
                className="h-[180px] p-4 bg-white rounded-xl shadow-sm cursor-pointer hover:bg-[#E6F0FA] transition-all"
                onClick={() => onSent(" make me a cat")}
              >
                <p className="text-[#1E293B] text-lg font-inter">
                  make me a cat
                </p>
                <FaHeart className="text-2xl text-[#E11D48] absolute bottom-3 right-3" />
              </div>
              <div
                className="h-[180px] p-4 bg-white rounded-xl shadow-sm cursor-pointer hover:bg-[#E6F0FA] transition-all"
                onClick={() => onSent("Plan a perfect date for us.")}
              >
                <p className="text-[#1E293B] text-lg font-inter">
                  Plan a perfect date
                </p>
                <FaHeart className="text-2xl text-[#E11D48] absolute bottom-3 right-3" />
              </div>
              <div
                className="h-[180px] p-4 bg-white rounded-xl shadow-sm cursor-pointer hover:bg-[#E6F0FA] transition-all"
                onClick={() => onSent("why is my bf an idiot?")}
              >
                <p className="text-[#1E293B] text-lg font-inter">
                  why is my bf an idiot?
                </p>
                <FaHeart className="text-2xl text-[#E11D48] absolute bottom-3 right-3" />
              </div>
            </div>
          </>
        ) : (
          <div className="py-0 px-[5%] max-h-[70vh] overflow-y-auto scrollbar-hidden">
            <div className="my-4 flex justify-end items-center gap-3">
              <p className="bg-[#2DD4BF] text-[#1E293B] p-3 rounded-xl max-w-[70%] shadow-sm font-inter text-base">
                {recentPrompt}
              </p>
              <Nobu />
            </div>
            <div className="my-4 flex items-start gap-3">
              <Yuji />
              {loading ? (
                <div className="w-full flex flex-col gap-2">
                  <div className="rounded-xl bg-[#E6F0FA] p-3 animate-pulse" />
                  <div className="rounded-xl bg-[#E6F0FA] p-3 animate-pulse w-3/4" />
                  <div className="rounded-xl bg-[#E6F0FA] p-3 animate-pulse w-1/2" />
                </div>
              ) : (
                <p
                  className="bg-white text-[#1E293B] p-3 rounded-xl max-w-[70%] shadow-sm font-inter text-base"
                  dangerouslySetInnerHTML={{ __html: resultData }}
                />
              )}
            </div>
          </div>
        )}

        <div className="absolute bottom-0 w-full max-w-[900px] px-5 mx-auto mt-5">
          <div className="flex items-center justify-between gap-4 bg-white py-2 px-5 rounded-full shadow-md">
            <input
              type="text"
              placeholder="Ask me anything..."
              className="flex-1 bg-transparent border-none outline-none p-2 text-base font-inter text-[#1E293B] focus:ring-2 focus:ring-[#2DD4BF]"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) =>
                e.key === "Enter" && input.trim() && onSent(input)
              }
            />
            <div className="flex gap-3 items-center">
              <MdAddPhotoAlternate className="text-xl text-[#6B7280] cursor-pointer hover:text-[#E11D48] transition-colors" />
              <FaMicrophone className="text-xl text-[#6B7280] cursor-pointer hover:text-[#E11D48] transition-colors" />
              {input.trim() && (
                <FaHeart
                  onClick={() => onSent(input)}
                  className="text-xl text-[#E11D48] cursor-pointer hover:scale-110 transition-transform"
                />
              )}
            </div>
          </div>
          <p className="text-sm text-center font-inter mt-2 font-semibold bg-[#d4812d] bg-opacity-60 rounded-full px-4 py-1 shadow-lg text-white">
            Made just forrr tuktukiiii 😁
          </p>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
