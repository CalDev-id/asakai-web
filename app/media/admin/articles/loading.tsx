export default function AdminArticlesLoading() {
  return (
    <div className="admin-loading" role="status" aria-label="Memuat daftar artikel" aria-busy="true">
      <div className="admin-loading-article-topline">
        <span className="admin-loading-topline admin-skeleton" />
        <span className="admin-loading-action admin-skeleton" />
      </div>
      <span className="admin-loading-title admin-skeleton" />
      <span className="admin-loading-intro admin-skeleton" />
      <div className="admin-table-wrap admin-loading-table-wrap">
        <table className="admin-table admin-loading-table" aria-hidden="true">
          <thead>
            <tr><th>Artikel</th><th>Kategori</th><th>Indonesia</th><th>English</th><th>Diperbarui</th><th /></tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }, (_, index) => (
              <tr key={index}>
                <td><span className="admin-loading-table-title admin-skeleton" /><span className="admin-loading-table-subtitle admin-skeleton" /></td>
                <td><span className="admin-loading-table-short admin-skeleton" /></td>
                <td><span className="admin-loading-table-pill admin-skeleton" /></td>
                <td><span className="admin-loading-table-pill admin-skeleton" /></td>
                <td><span className="admin-loading-table-date admin-skeleton" /></td>
                <td><span className="admin-loading-table-icon admin-skeleton" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <span className="admin-loading-announcement">Memuat daftar artikel...</span>
    </div>
  );
}
