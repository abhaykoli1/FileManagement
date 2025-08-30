import { Bell, Menu } from "lucide-react";
import { useState } from "react";
import Sidebar from "./Sidebar";
import { CurrentUser } from "../pages/Auth/User";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="flex fixed right-0 left-0 px-10 shadow-sm top-0 bg-white z-10 justify-between items-center  py-3">
      <CurrentUser />

      <div className="flex items-center gap-4">
        <Bell className="w-6 h-6 text-gray-700" />
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-700 text-3xl cursor-pointer hover:text-gray-900"
        >
          <Menu className="w-6 h-6 text-gray-700" />
        </div>
      </div>
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
    </header>
  );
}
