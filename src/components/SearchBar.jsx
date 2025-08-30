import { Search, SlidersHorizontal } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="flex gap-3 w-full  ">
      <div className="flex items-center bg-gray-100 rounded-lg px-3 flex-grow">
        <Search className="w-5 h-5 text-slate-800" />
        <input
          type="text"
          placeholder="Search for file"
          className="bg-transparent text-slate-800 outline-none px-2 py-2 w-full"
        />
      </div>
    </div>
  );
}
