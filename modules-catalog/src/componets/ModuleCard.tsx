import { ModuleLevel, ModuleTrack } from '@/data/modules';

interface ModuleCardProps {
  title: string;
  track: ModuleTrack;
  hours: number;
  level: ModuleLevel;
  shortDesc: string;
}

const trackBadgeColors: Record<ModuleTrack, string> = {
  Frontend: 'bg-blue-100 text-blue-800',
  Backend: 'bg-emerald-100 text-emerald-800',
  Инструменты: 'bg-purple-100 text-purple-800',
};

export function ModuleCard({
  title,
  track,
  hours,
  level,
  shortDesc,
}: ModuleCardProps) {
  return (
    <article className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${trackBadgeColors[track]}`}
          >
            {track}
          </span>
          <span className="text-xs font-medium text-gray-500">
            {hours} ч.
          </span>
        </div>

        <h2 className="text-lg font-bold text-gray-900 mb-2">{title}</h2>

        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          {shortDesc}
        </p>
      </div>

      <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
        <span className="text-gray-500">Уровень сложности:</span>
        <span className="font-semibold text-gray-800">{level}</span>
      </div>
    </article>
  );
}
