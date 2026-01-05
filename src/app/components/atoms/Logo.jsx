// components/Logo.tsx
import { ChevronDown } from "lucide-react";
import Image from "next/image";

const Logo = () => {
  return (
    <div className="relative w-105 h-16">
      {/* Logo image */}
      <Image
        src="/images/logo.png"
        alt="logo"
        width={121}
        height={21}
        className="absolute left-8 top-5 w-30 h-5.25 object-contain"
        priority
      />

      {/* Vertical divider */}
      <div className="absolute left-42 top-4 h-7.5 w-px bg-gray-300" />

      {/* Text block */}
      <div className="absolute left-[11.125rem] top-2.5 flex flex-col">
        <span className="h-[1.3125rem] text-[14px] font-medium leading-[1.3125rem] text-[#666666]">
          Delivery to
        </span>

        <div className="flex items-center gap-1 text-[14px] font-medium text-black">
          <span>Bengaluru</span>
          <span>123456</span>

          <Image
            src="/images/down.png"
            alt="down"
            width={16}
            height={16}
            className="inline-block"
          />
        </div>
      </div>
    </div>
  );
};

export default Logo;

// import Image from "next/image";

// const Logo = () => {
//   return (
//     <div className="relative w-105 h-16 ">
//       {/* Logo */}
//       <Image
//         src="/images/logo.png"
//         alt="logo"
//         width={121}
//         height={21}
//         className="absolute left-8 top-5.5 w-30 h-5 object-contain opacity-100"
//         priority
//       />

//       {/* Text block */}
//       <div className="absolute left-45 top-2.5 flex flex-col ">
//         <span className="w-18.5 h-5 text-[14px] leading-5 font-medium text-[#666666]">
//           Delivery to
//         </span>
//         <span className="w-32 h-5 font-medium text-[14px] leading-5 text-black">
//           Bengaluru 123456
//         </span>
//       </div>
//     </div>
//   );
// };

// export default Logo;

// import Image from "next/image";

// const Logo = () => {
//   return (
//     <div className="">
//       <Image
//         src="/images/logo.png"
//         alt="logo"
//         width={121}
//         height={21}
//         className="w-[121px] h-[21px] object-contain absolute left-[32px] top-[22px] opacity-100"
//         priority
//       />
//     </div>
//   );
// };

// export default Logo;
