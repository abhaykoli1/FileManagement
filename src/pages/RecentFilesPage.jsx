import { ArrowLeft, Search, MoreVertical } from "lucide-react";
import SearchBar from "../components/SearchBar";

const files = [
  {
    icon: "https://cdn-icons-png.flaticon.com/512/337/337946.png",
    name: "Transform_your_Life",
    date: "29 Oct 2023",
    size: "329.4 MB",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/716/716784.png",
    name: "Passwords",
    date: "29 Oct 2023",
    size: "22 MB",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/337/337946.png",
    name: "Presentation_Doc",
    date: "28 Oct 2023",
    size: "122 MB",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/337/337959.png",
    name: "Employee Info",
    date: "25 Oct 2023",
    size: "2.4 MB",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/337/337973.png",
    name: "Diwali Illustration",
    date: "24 Oct 2023",
    size: "11 MB",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/337/337990.png",
    name: "Bucket_List",
    date: "22 Oct 2023",
    size: "233 MB",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/337/337938.png",
    name: "Camera Images",
    date: "19 Oct 2023",
    size: "34 MB",
  },
];

export default function RecentFilesPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Top Header */}
      <section className="px-10">
        <SearchBar />
      </section>

      {/* Files List */}
      <section className="md:mt-5 mt-3 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 md:gap-5 gap-3 px-10  mx-auto">
        {files.map((file, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-white md:px-5 px-4 md:py-4 py-3 rounded-xl shadow-sm"
          >
            <div className="flex items-center gap-3">
              <img src={file.icon} alt={file.name} className="w-10 h-10" />
              <div>
                <p className="font-medium">{file.name}</p>
                <p className="text-gray-500 text-sm">
                  {file.date} | {file.size}
                </p>
              </div>
            </div>
            <MoreVertical className="text-gray-500" />
          </div>
        ))}
      </section>
    </div>
  );
}
