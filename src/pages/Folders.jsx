import React, { useState, useEffect } from "react";
import { Folder, File } from "lucide-react"; // icons
import axiosInstance from "../utils/axiosInstance";
import { useNavigate } from "react-router-dom";

const items = [
  { name: "aithna", type: "folder", count: "14 items" },
  { name: "App", type: "folder", count: "7 items" },
  { name: "assets", type: "folder", count: "89 items" },
];


export default function FoldersPage() {
  const [foldersRawData, setFoldersRawdata] = useState([])
  const [filseRawData, setFilseRawdata] = useState([])
  useEffect(() => {
    const fetchFolders = async () => {
      try {
        const response = await axiosInstance.get("folder/folder-get-root");


        setFoldersRawdata(response.data.data.folderes);
        setFilseRawdata(response.data.data.files)
        console.log("Decrypted Response:", response.data.data);
      } catch (error) {
        console.log("Error on fetching folders", error);
      }
    };
    fetchFolders();
  }, []);
  const navigate = useNavigate();
  return (
    <div className="min-h-screen ">
      <div className="grid grid-cols-6 gap-6">
        {foldersRawData.map((item, i) => (
          <div key={i} 
          onClick={() => navigate(`/folders/${item['_id']['\u0024oid']}`)}
          className="flex flex-col items-center space-y-2">
            <div className="w-16 h-16 flex items-center justify-center">
              {/* {item.type === "folder" ? (
                
              ) : (
                <File className="w-12 h-12 text-gray-700" />
              )} */}
              <Folder className="w-12 h-12 text-blue-500" />
            </div>
            <p className="text-sm font-medium text-gray-800 w-20 text-center">
              {item.name}
            </p>
            <p className="text-xs text-gray-500 text-center">
              {item.count || item.size}
            </p>
          </div>
        ))}
        {filseRawData.map((item, i) => (
          <div key={i} className="flex flex-col items-center space-y-2">
            <div className="w-16 h-16 flex items-center justify-center">
                     <File className="w-12 h-12 text-gray-700" />
            
            </div>
            <p className="text-sm font-medium text-gray-800 w-20 text-center">
              {item.name}
            </p>
            <p className="text-xs text-gray-500 text-center">
              {item.count || item.size}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
