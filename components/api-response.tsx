import type { ApiResult } from "../lib/api";

export function ApiResponse({ result }: { result: ApiResult | null }) {
  return (
    <section
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
      aria-live="polite"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold">API response</h2>
        {result && (
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              result.ok
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700"
            }`}
          >
            {result.status === null
              ? "Connection error"
              : `${result.status} ${result.ok ? "OK" : "Error"}`}
          </span>
        )}
      </div>
      {result ? (
        <pre
          className={`max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-xl p-4 font-mono text-xs leading-5 ${
            result.ok
              ? "bg-emerald-50 text-emerald-950"
              : "bg-rose-50 text-rose-950"
          }`}
        >
          {result.body}
        </pre>
      ) : (
        <div className="flex min-h-28 items-center justify-center rounded-xl border border-dashed border-slate-200 px-5 text-center text-sm text-slate-500">
          The response will appear here after you send the request.
        </div>
      )}
    </section>
  );
}
