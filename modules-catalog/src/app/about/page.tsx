export default function AboutPage() {
  return (
    <section className="max-w-2xl bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">О проекте</h1>
      <p className="text-gray-700 leading-relaxed mb-6">
        веб-приложение Каталог учебных модулей
      </p>

      <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
        <p>
          <span className="font-semibold text-gray-900">Автор:</span>{' '}
          <span className="text-gray-700">Пеганов Станислав</span>
        </p>
        <p>
          <span className="font-semibold text-gray-900">Группа:</span>{' '}
          <span className="text-gray-700">10-23</span>
        </p>
      </div>
    </section>
  );
}
