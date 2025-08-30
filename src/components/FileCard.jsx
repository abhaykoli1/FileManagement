export default function FileCard({ color, icon, title, used, total }) {
  const percent = (used / total) * 100;

  return (
    <div
      className={`rounded-2xl p-5 w-ful !max - w-[240px]`}
      style={{ backgroundColor: color }}
    >
      <div className="flex justify-between items-start">
        <img src={icon} alt={title} className="w-12 h-12" />
        <div className="text-white font-bold">⋮</div>
      </div>
      <h3 className="text-white font-semibold mt-4">{title}</h3>
      <div className="mt-3 bg-white/30 rounded-full h-2">
        <div
          className="bg-yellow-400 h-2 rounded-full"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
      <p className="text-white text-sm mt-2">
        Used: {used} GB / {total} GB
      </p>
      <button className="mt-4 bg-white text-black px-4 py-1 rounded-full font-medium">
        Clean
      </button>
    </div>
  );
}
