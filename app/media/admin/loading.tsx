export default function AdminLoading() {
  return (
    <div className="admin-loading" role="status" aria-label="Memuat workspace" aria-busy="true">
      <span className="admin-loading-topline admin-skeleton" />
      <span className="admin-loading-title admin-skeleton" />
      <span className="admin-loading-intro admin-skeleton" />
      <div className="admin-loading-panel">
        <span className="admin-loading-panel-heading admin-skeleton" />
        {Array.from({ length: 4 }, (_, index) => (
          <div className="admin-loading-row" key={index}>
            <span className="admin-loading-row-main admin-skeleton" />
            <span className="admin-loading-row-meta admin-skeleton" />
          </div>
        ))}
      </div>
      <span className="admin-loading-announcement">Memuat halaman...</span>
    </div>
  );
}
