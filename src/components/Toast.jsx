export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 px-gutter-md py-gutter-sm rounded-full bg-light-inverse-surface text-light-inverse-on-surface shadow-lg flex items-center gap-gutter-sm"
      role="status"
    >
      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
        check_circle
      </span>
      <span className="font-label text-label-md">{message}</span>
    </div>
  );
}
