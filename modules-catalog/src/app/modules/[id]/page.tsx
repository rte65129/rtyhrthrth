import { Suspense } from 'react';
import Link from 'next/link';
import { COURSE_MODULES } from '@/data/modules';

interface ModulePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return COURSE_MODULES.map((module) => ({
    id: String(module.id),
  }));
}

async function ModuleContent({ params }: ModulePageProps) {
  const { id } = await params;
  const numericId = Number(id);

  const moduleItem = !Number.isNaN(numericId)
    ? COURSE_MODULES.find((m) => m.id === numericId)
    : undefined;

  if (!moduleItem) {
    return (
      <main className="max-w-2xl mx-auto p-6 text-center py-20">
        <div className="border border-gray-200 rounded-2xl p-8 bg-white shadow-sm">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
            Ошибка 404
          </p>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Модуль не найден
          </h1>
          <p className="text-gray-600 mb-6">
            Модуль с идентификатором «{id}» не существует в программе курса.
          </p>
          <Link
            href="/"
            className="inline-block bg-blue-600 text-white font-medium px-5 py-2.5 rounded-lg hover:bg-blue-700 transition"
          >
            Назад к каталогу
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto p-6">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 mb-6 transition"
      >
        Назад к каталогу
      </Link>

      <article className="border border-gray-200 rounded-2xl p-6 md:p-8 bg-white shadow-sm">
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <span className="text-xs font-semibold px-3 py-1 rounded-md bg-blue-50 text-blue-700">
            {moduleItem.track}
          </span>
          <span className="text-xs font-medium px-3 py-1 rounded-md bg-gray-100 text-gray-700">
            Уровень: {moduleItem.level}
          </span>
          <span className="text-xs font-medium px-3 py-1 rounded-md bg-emerald-50 text-emerald-700">
            {moduleItem.hours} ч.
          </span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {moduleItem.title}
        </h1>

        <p className="text-gray-700 text-base leading-relaxed mb-8">
          {moduleItem.fullDesc}
        </p>

        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-3">
            Программа и темы модуля
          </h2>
          <ul className="space-y-2.5">
            {moduleItem.topics.map((topic, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-gray-700 text-sm md:text-base"
              >
                <span className="text-blue-600 font-bold">•</span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </main>
  );
}

export default function ModuleDetailsPage({ params }: ModulePageProps) {
  return (
    <Suspense fallback={<div className="max-w-3xl mx-auto p-6 text-gray-500">Загрузка модуля...</div>}>
      <ModuleContent params={params} />
    </Suspense>
  );
}
