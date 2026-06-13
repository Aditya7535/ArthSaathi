export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-4">
      <div className="w-8 h-8 border-4 border-surface-container-high border-t-primary rounded-full animate-spin"></div>
    </div>
  );
}
