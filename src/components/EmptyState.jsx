function EmptyState({
  title = "Nothing here yet",
  message = "There is no information to display.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="rounded-xl bg-white px-6 py-16 text-center shadow-sm">
      <div className="mb-4 text-5xl">📦</div>

      <h2 className="text-xl font-bold text-[#142B4A]">
        {title}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-gray-500">
        {message}
      </p>

      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-6 rounded-lg bg-[#142B4A] px-6 py-3 font-semibold text-white hover:bg-[#285B91]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;