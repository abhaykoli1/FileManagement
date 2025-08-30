import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import FileCard from "../components/FileCard";
import RecentFileItem from "../components/RecentFileItem";
import { useState } from "react";
import AddFolder from "../components/AddFolder";

export default function Dashboard() {
  const [folders, setFolders] = useState([]);

  const handleAddFolder = (folder) => {
    setFolders([...folders, folder]);
  };

  return (
    <section className="bg-gray-50 px-10  min-h-screen">
      <SearchBar />
      <div className="">
        <section className=" pt-4">
          <h2 className="font-semibold text-lg">My Files</h2>
          <div className="flex gap-4 mt-4 flex-wrap">
            <FileCard
              color="#3B82F6"
              icon="https://cdn-icons-png.flaticon.com/512/716/716784.png"
              title="File Manager"
              used={48.5}
              total={128}
            />

            <FileCard
              color="#EF4444"
              icon="https://upload.wikimedia.org/wikipedia/commons/d/da/Google_Drive_logo.png"
              title="Google Drive"
              used={28.5}
              total={128}
            />

            <div className="flex">
              {folders.map((f, i) => (
                <FileCard
                  key={i}
                  color={f.color}
                  icon="https://cdn-icons-png.flaticon.com/512/716/716784.png" // Replace with your icon path
                  title={f.title}
                  used={f.used}
                  total={f.total}
                />
              ))}
            </div>
            <AddFolder onAdd={handleAddFolder} />
          </div>
        </section>

        {/* Recent Files */}
        <section className="mt-6">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-lg">Recent Files</h2>
            <a href="/recent-files" className="text-blue-500 text-[15px]">
              View More →
            </a>
          </div>
          <div className="flex flex-col gap-3 mt-3">
            <RecentFileItem
              icon="https://cdn-icons-png.flaticon.com/512/337/337946.png"
              name="Transform_your_Life"
              date="29 Oct 2023"
              size="329.4 MB"
            />
            <RecentFileItem
              icon="https://cdn-icons-png.flaticon.com/512/716/716784.png"
              name="Passwords"
              date="29 Oct 2023"
              size="22 MB"
            />
            <RecentFileItem
              icon="https://cdn-icons-png.flaticon.com/512/337/337946.png"
              name="Presentation_Doc"
              date="29 Oct 2023"
              size="12 MB"
            />
          </div>
        </section>
      </div>
    </section>
  );
}
