function ErrorState({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center"
    >
      <div className="mb-3 text-4xl">!</div>

      <h2 className="text-xl font-bold text-red-800">
        Something went wrong
      </h2>

      <p className="mt-2 text-sm text-red-700">
        {message || "We could not load the information."}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-5 rounded-lg bg-[#142B4A] px-6 py-3 font-semibold text-white hover:bg-[#285B91]"
        >
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorState;