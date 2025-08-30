export default function RecentFileItem({ icon, name, date, size }) {
  return (
    <div className="flex items-center justify-between bg-white px-4 py-3 rounded-xl shadow-sm">
      <div className="flex items-center gap-3">
        <img src={icon} alt={name} className="w-10 h-10" />
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-gray-500 text-sm">
            {date} | {size}
          </p>
        </div>
      </div>
      <div className="text-gray-500 text-xl">⋮</div>
    </div>
  );
}
