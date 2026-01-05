// components/Header.tsx
import Logo from "../atoms/Logo";
import SearchBar from "../atoms/Search";
import Login from "../atoms/Login";

const Header = () => {
  return (
    <header className="relative w-full max-w-7xl h-16 mx-auto border">
      {/* Logo (keeps its own internal sizing) */}
      <div className="absolute inset-y-0 left-0 flex items-center">
        <Logo />
      </div>

      {/* Search: 464×45 at (367,10) */}
      <div className="absolute left-91.75 top-2.5">
        <SearchBar />
      </div>

      {/* Login: 393×52 at (855,6) */}
      <div className="absolute left-213.75 top-1.5">
        <Login />
      </div>
    </header>
  );
};

export default Header;

// import React from "react";
// import Logo from "../atoms/Logo";
// import SearchBar from "../atoms/Search";
// import Login from "../atoms/Login";

// const Header = () => {
//   return (
//     <div className="flex w-full">
//       <Logo />
//       <SearchBar />
//       <Login />
//     </div>
//   );
// };

// export default Header;
