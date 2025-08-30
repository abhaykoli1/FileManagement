import { X } from "lucide-react";
import { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";

export default function Sidebar({ isOpen, setIsOpen }) {
  const [user, setUser] = useState(null);

  console.log(user);
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axiosInstance.get("/auth/me");
        setUser(response.data.data);
      } catch (error) {
        console.log("Error fetching user:", error);
      }
    };

    fetchUser();
  }, []);
  return (
    <div
      className={`fixed top-0 right-0 h-full w-64 bg-white text-gray-900 transform 
      ${isOpen ? "translate-x-0" : "translate-x-full"} 
      transition-transform duration-300 ease-in-out z-50`}
    >
      <div className="py-[24px] px-4 text-xl font-bold border-b border-gray-200 flex justify-between">
        <span></span>
        <div
          onClick={() => setIsOpen(false)}
          className="text-gray-400 hover:text-gray-900 "
        >
          <X />
        </div>
      </div>
      <nav className="p-4 space-y-3">
        <a href="/" className="block hover:bg-gray-100 px-3 py-2 rounded">
          Dashboard
        </a>
        <a
          href="/folders"
          className="block hover:bg-gray-100 px-3 py-2 rounded"
        >
          Folders
        </a>
        <a
          href="/recent-files"
          className="block hover:bg-gray-100 px-3 py-2 rounded"
        >
          Recent Files
        </a>

        {user?.role === "admin" ? (
          <a
            href="/users-list"
            className="block hover:bg-gray-100 px-3 py-2 rounded"
          >
            Users List
          </a>
        ) : (
          ""
        )}
      </nav>
    </div>
  );
}
