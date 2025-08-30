import React from "react";
import { Folder, File } from "lucide-react"; // icons

const items = [
  { name: "aithna", type: "folder", count: "14 items" },
  { name: "App", type: "folder", count: "7 items" },
  { name: "assets", type: "folder", count: "89 items" },
];

export default function FoldersPage() {
  return (
    <div className="min-h-screen ">
      <div className="grid grid-cols-6 gap-6">
        {items.map((item, i) => (
          <div key={i} className="flex flex-col items-center space-y-2">
            <div className="w-16 h-16 flex items-center justify-center">
              {item.type === "folder" ? (
                <Folder className="w-12 h-12 text-blue-500" />
              ) : (
                <File className="w-12 h-12 text-gray-700" />
              )}
            </div>
            <p className="text-sm font-medium text-gray-800 truncate w-20 text-center">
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
