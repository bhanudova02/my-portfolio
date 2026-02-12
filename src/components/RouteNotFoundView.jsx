export default function RouteNotFoundView({ title, message, buttonLabel, onAction }) {
  return (
    <main className="bg-gray-50 min-h-[40vh]">
      <div className="w-[90%] max-w-6xl mx-auto py-16">
        <h1 className="main-title-size font-bold text-zinc-800">{title}</h1>
        <p className="text-gray-600 mt-3">{message}</p>
        <button
          type="button"
          onClick={onAction}
          className="mt-6 bg-zinc-800 text-white px-4 py-2.5 rounded-sm border border-gray-200 hover:bg-zinc-700 transition-colors cursor-pointer"
        >
          {buttonLabel}
        </button>
      </div>
    </main>
  )
}
