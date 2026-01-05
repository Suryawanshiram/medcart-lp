// components/Login.tsx
import { Plus, ShoppingCart, User } from "lucide-react";
import Image from "next/image";

const iconsWithText = [
  { icon: User, text: "Login", width: "w-[5.4375rem]" }, // 87px
  { icon: ShoppingCart, text: "Cart", width: "w-[5rem]" }, // 80px
  { icon: Plus, text: "Become a Seller", width: "w-[10.125rem]" }, // 162px
];

const Login = () => {
  return (
    <div className="relative w-98.25 h-13 flex items-center gap-6">
      {iconsWithText.map(({ icon: Icon, text, width }, index) => (
        <div key={index} className={`flex items-center gap-2 ${width} h-5.25`}>
          <div className="w-5 h-5 flex items-center justify-center">
            <Icon className="w-5 h-5 text-[#60096A]" />
          </div>
          <span className="text-[14px] leading-5.25 font-medium text-gray-900 whitespace-nowrap">
            {text}
          </span>
        </div>
      ))}
      <Image
        src="/images/dot-ver.png"
        alt="dot"
        width={100}
        height={100}
        className="w-12 h-12 text-[#60096A] object-contain"
      />
    </div>
  );
};

export default Login;
