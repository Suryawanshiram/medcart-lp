// components/Banner.tsx
import Image from "next/image";

const Banner = () => {
  return (
    <section className="mx-auto w-full max-w-sm rounded-xl bg-gradient-to-b from-[#037253] to-[#05CD7C] px-4 py-8 text-white sm:max-w-5xl sm:px-8">
      {/* Confetti + Success Icon */}
      <div className="relative mx-auto mb-6 h-32 w-32 sm:h-40 sm:w-40">
        <Image
          src="/images/confetti.png"
          alt=""
          fill
          className="object-contain"
        />
        <Image
          src="/images/right-icon.png"
          alt="success"
          width={56}
          height={56}
          className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2"
        />
      </div>

      {/* Title */}
      <h2 className="mb-3 text-center text-lg font-semibold sm:text-xl">
        Your order no. 122334455 is placed!
      </h2>

      {/* Description */}
      <p className="mb-6 text-center text-sm opacity-90 sm:text-base">
        We will notify you once this order gets confirmed and send your updates
        thereafter
      </p>

      {/* Report Card */}
      <div className="mx-auto rounded-xl bg-white p-4 text-center text-sm text-black sm:flex sm:items-center sm:justify-center sm:h-48">
        <div>
          <Image
            src="/images/mobReportCard.png"
            alt="Prescription"
            width={120}
            height={150}
            className="mx-auto mb-3"
          />
          <p className="font-medium">
            We are reviewing your prescription now to confirm your order
          </p>
        </div>
      </div>
    </section>
  );
};

export default Banner;

// import { Check } from "lucide-react";

// const Banner = () => {
//   return (
//     <section
//       className="
//         w-[54.125rem] h-[32.1875rem]
//         mt-[4.0625rem]
//         mx-auto
//         rounded-xl
//         bg-gradient-to-b from-[#037253] to-[#05CD7C]
//         flex flex-col items-center
//         pt-16
//         text-white
//       "
//     >
//       {/* Success icon */}
//       <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4">
//         <Check className="w-8 h-8 text-[#037253]" />
//       </div>

//       <p className="text-base mb-2">Great Job</p>

//       <h2 className="text-2xl font-semibold mb-3">
//         Your Order No. 122334455 is Placed
//       </h2>

//       <p className="text-sm opacity-90 mb-10">
//         We will notify you once this order gets confirmed and send your updates
//         thereafter
//       </p>

//       {/* White card */}
//       <div className="w-[46.25rem] h-[11.25rem] bg-white rounded-xl flex items-center justify-center text-black">
//         <img src="/images/delivery.png" alt="delivery" className="w-10 h-10" />
//         <p className="text-sm">
//           We're reviewing your prescription now to confirm your order
//         </p>
//       </div>
//     </section>
//   );
// };

// export default Banner;
