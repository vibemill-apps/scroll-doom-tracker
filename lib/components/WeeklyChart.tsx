import type { WeeklyPoint } from "@/lib/data";

interface Props {
  data: WeeklyPoint[];
}

export function WeeklyChart({ data }: Props) {
  const maxHours = Math.max(...data.map((d) => d.hours), 1);
  const barMaxHeight = 120; // px

  return (
    <div className="flex items-end gap-3 h-32 pt-2">
      {data.map((point, idx) => {
        const height = (point.hours / maxHours) * barMaxHeight;
        return (
          <div
            key={idx}
            className="flex flex-col items-center flex-1"
            title={`${point.week}: ${point.hours.toFixed(1)} hours`}
          >
            <span className="text-xs text-gray-500 mb-1 font-mono">
              {point.hours.toFixed(1)}
            </span>
            <div
              style={{
                height: `${height}px`,
                width: "100%",
                maxWidth: "48px",
              }}
              className="bg-blue-800 rounded-t"
            />
            <span className="text-xs text-gray-600 mt-1 truncate w-full text-center">
              {point.week}
            </span>
          </div>
        );
      })}
    </div>
  );
}
