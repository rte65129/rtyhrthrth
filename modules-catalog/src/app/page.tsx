'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { COURSE_MODULES, ModuleTrack } from '@/data/modules';

type FilterTrack = 'Все' | ModuleTrack;
type SortOrder = 'asc' | 'desc';

const TRACKS: FilterTrack[] = ['Все', 'Frontend', 'Backend', 'Инструменты'];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTrack, setSelectedTrack] = useState<FilterTrack>('Все');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const filteredModules = useMemo(() => {
    return COURSE_MODULES
      .filter((module) => {
        const matchesSearch = module.title
          .toLowerCase()
          .includes(searchQuery.toLowerCase().trim());
        const matchesTrack =
          selectedTrack === 'Все' || module.track === selectedTrack;

        return matchesSearch && matchesTrack;
      })
      .sort((a, b) => {
        return sortOrder === 'asc' ? a.hours - b.hours : b.hours - a.hours;
      });
  }, [searchQuery, selectedTrack, sortOrder]);

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Каталог модулей курса</h1>

      <div className="bg-gray-100 p-4 rounded-xl mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          type="text"
          placeholder="Поиск по названию модуля..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 w-full md:w-1/3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="flex flex-wrap gap-2">
          {TRACKS.map((track) => (
            <button
              key={track}
              onClick={() => setSelectedTrack(track)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                selectedTrack === track
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-gray-700 hover:bg-gray-200'
              }`}
            >
              {track}
            </button>
          ))}
        </div>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as SortOrder)}
          className="border border-gray-300 rounded-lg px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="asc">Часы: по возрастанию</option>
          <option value="desc">Часы: по убыванию</option>
        </select>
      </div>

      {filteredModules.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 text-lg font-medium">Модули не найдены</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredModules.map((module) => (
            <Link
              key={module.id}
              href={`/modules/${module.id}`}
              className="flex flex-col justify-between border border-gray-200 rounded-xl p-5 bg-white hover:shadow-lg hover:border-blue-300 transition"
            >
              <div>
                <div className="flex justify-between items-center gap-2 mb-3">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700">
                    {module.track}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-gray-100 text-gray-600">
                    {module.level}
                  </span>
                </div>

                <h2 className="text-xl font-bold mb-2 text-gray-900">
                  {module.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4">
                  {module.shortDesc}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                <span>Нагрузка:</span>
                <span className="font-semibold text-gray-800">
                  {module.hours} ч.
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
