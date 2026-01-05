"use client";
import Image from "next/image";
import React, { useState } from "react";

const SideBar = () => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <aside
      className="
        w-full
        max-w-[360px]
        lg:max-w-[420px]
        mx-auto
        bg-white
        px-4 py-6
        border-l
      "
    >
      {/* Delivering to */}
      <div className="mb-6">
        <h3 className="text-base font-semibold text-black">Delivering to</h3>
        <p className="mt-1 text-base text-gray-800">Home</p>
        <p className="mt-1 text-sm text-gray-500 leading-relaxed">
          Singhal General store, Varun Path, Varun Nagar, Jaipur, Rajasthan
          302020, India
        </p>
        <p className="mt-3 text-[15px] font-semibold text-[#FF6D00]">
          Expected delivery date : 25 Dec ’25 – 27 Dec ’25
        </p>
      </div>

      <hr className="mb-6" />

      {/* Order Summary */}
      <h3 className="mb-4 text-base font-semibold text-black">Order Summary</h3>

      <div className="mb-2 flex items-start gap-3">
        <Image
          src="/images/doloTab.png"
          alt="Dolo 500"
          width={48}
          height={48}
          className="h-12 w-12 rounded border"
        />
        <div className="text-black">
          <p className="text-sm font-semibold">Dolo 500 Tablet</p>
          <p className="text-xs font-medium">Pain killer</p>
        </div>
      </div>

      <p className="mb-4 text-xs text-gray-500">+4 More items</p>

      <hr className="mb-4" />

      {/* Price Breakdown */}
      <div className="space-y-2 text-sm">
        <Row label="Item total (MRP)" value="₹4274.43" />
        <Row label="Handling charges" value="₹45" />
        <Row label="Total Discount" value="-₹50" green />
        <Row label="Coupon Code" value="-₹70" green />
        <Row label="Med-cart Credits" value="-₹70" green />
        <Row label="Shipping fee" value="₹12" />
      </div>

      <hr className="my-4" />

      {/* Buttons */}
      {!showDetails && (
        <div className="mt-4 flex gap-3 lg:sticky lg:bottom-4 lg:bg-white lg:pt-4">
          {/* Explore more — Desktop only */}
          <button
            onClick={() => setShowDetails(true)}
            className="
              hidden lg:block
              h-10 w-1/2 rounded-lg
              border border-[#60096A]
              text-xs font-semibold text-[#60096A]
            "
          >
            Explore more
          </button>

          {/* Track order — Mobile */}
          <button
            onClick={() => setShowDetails(true)}
            className="
              lg:hidden
              h-10 w-full rounded-lg
              bg-[#6E0B78]
              text-xs font-semibold text-white
            "
          >
            Track order
          </button>

          {/* Track order — Desktop */}
          <button
            className="
              hidden lg:block
              h-10 w-1/2 rounded-lg
              bg-[#6E0B78]
              text-xs font-semibold text-white
            "
          >
            Track order
          </button>
        </div>
      )}

      {/* Payment Details */}
      {showDetails && (
        <div className="mt-6 space-y-3">
          <div className="relative overflow-hidden rounded-xl bg-[#3346D3]">
            {/* Wave */}
            <svg
              className="absolute top-0 left-0 w-full"
              viewBox="0 0 1440 60"
              preserveAspectRatio="none"
            >
              <path
                d="M0,40 C120,20 240,60 360,40 480,20 600,60 720,40 840,20 960,60 1080,40 1200,20 1320,60 1440,40 L1440,0 L0,0 Z"
                fill="#ffffff"
              />
            </svg>

            {/* Content */}
            <div className="relative flex items-center justify-center gap-2 px-4 py-4 pt-8 text-sm font-semibold text-white">
              <span>🎉</span>
              <span>You saved ₹577.00 on this order</span>
            </div>
          </div>

          <p className="text-xs text-gray-500">
            *Prices shown are indicative, inclusive of all taxes and may
            slightly vary once the final bill is generated.
            <span className="ml-1 cursor-pointer font-medium text-[#6E0B78]">
              See more
            </span>
          </p>

          <div className="space-y-1 text-xs text-gray-700">
            <p className="font-semibold text-black">Paid via UPI</p>
            <p>From : Slice cc (XX9395)</p>
            <p>Txn ID : 123456789012345</p>
            <p>Date : 29 Dec ’25 8:10 PM</p>
          </div>
        </div>
      )}

      <hr className="my-4" />

      {/* Amount Paid */}
      <div className="flex items-center justify-between text-black">
        <span className="text-base font-semibold">Amount paid</span>
        <span className="text-base font-semibold">₹1,999.00*</span>
      </div>
    </aside>
  );
};

const Row = ({ label, value, green }) => (
  <div className="flex justify-between">
    <span className={green ? "text-green-600" : "text-gray-600"}>{label}</span>
    <span className={green ? "text-green-600" : "text-gray-800"}>{value}</span>
  </div>
);

export default SideBar;
