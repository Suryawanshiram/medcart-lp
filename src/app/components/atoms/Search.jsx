// components/SearchBar.tsx
import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="relative w-116 h-11.25 border rounded-lg">
      <input
        type="text"
        placeholder="Search for Medicines or Health Products"
        className="
          absolute left-4 top-3
          text-[#666666]
          w-69.75 h-5
          text-sm leading-5
          outline-none
          bg-transparent
          rounded-lg
        "
      />

      <Search className="absolute top-3 right-4 w-5 h-5 text-gray-500" />
    </div>
  );
};

export default SearchBar;
