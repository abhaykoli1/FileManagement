import React, { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance";

export const CurrentUser = () => {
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
    <section>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full capitalize bg-red-500 text-2xl text-center items-center justify-center flex text-white font-semibold">
          {user?.username[0]}
        </div>
        <div>
          <p className="text-sm text-gray-500">Welcome</p>
          <h2 className="font-semibold text-lg">{user?.username}</h2>
        </div>
      </div>
    </section>
  );
};
