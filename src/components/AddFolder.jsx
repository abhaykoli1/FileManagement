import React, { useState } from "react";

export default function AddFolder({ onAdd, percent }) {
  const [isOpen, setIsOpen] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [color, setColor] = useState("#4F46E5"); // Default Indigo
  const [used, setUsed] = useState("");
  const [total, setTotal] = useState("");
  const [permissions, setPermissions] = useState("read");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newFolder = {
      title: folderName,
      color,
      used: parseFloat(used),
      total: parseFloat(total),
      permissions,
    };

    onAdd(newFolder);
    setIsOpen(false);
    setFolderName("");
    setUsed("");
    setTotal("");
    setPermissions("read");
  };

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className={`rounded-2xl p-5 w-full max-w-[240px] flex  flex-col items-center hover:scale-[102%] cursor-pointer justify-center cursor-pointer0 bg-amber-500`}
      >
        <span className="flex items-center text-white text-5xl ">+</span>
        <span className="text-center text-xl text-white font-bold">
          Add Folder
        </span>
      </div>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 bg-opacity-50 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6">
            <h2 className="text-xl font-semibold mb-4">Add New Folder</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Folder Name</label>
                <input
                  type="text"
                  value={folderName}
                  onChange={(e) => setFolderName(e.target.value)}
                  required
                  className="mt-1 w-full border rounded-lg px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Color</label>
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="mt-1 w-16 h-10 border rounded-lg"
                />
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium">Used (GB)</label>
                  <input
                    type="number"
                    value={used}
                    onChange={(e) => setUsed(e.target.value)}
                    required
                    className="mt-1 w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium">
                    Total (GB)
                  </label>
                  <input
                    type="number"
                    value={total}
                    onChange={(e) => setTotal(e.target.value)}
                    required
                    className="mt-1 w-full border rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">Permissions</label>
                <select
                  value={permissions}
                  onChange={(e) => setPermissions(e.target.value)}
                  className="mt-1 w-full border rounded-lg px-3 py-2"
                >
                  <option value="read">Read Only</option>
                  <option value="write">Read & Write</option>
                  <option value="owner">Owner</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
