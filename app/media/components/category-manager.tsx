"use client";

import { Fragment, useState, type FormEvent } from "react";
import { CheckCircle2, LoaderCircle, Pencil, Save, X } from "lucide-react";
import { invalidateAdminData } from "@media/lib/admin-data";
import "./category-manager.css";

type CategoryFormData = {
  id: string;
  key: string;
  number: string;
  idName: string;
  idDescription: string;
  enName: string;
  enDescription: string;
  articleCount: number;
};
type EditableField = "idName" | "idDescription" | "enName" | "enDescription";

export function CategoryManager({ categories }: { categories: CategoryFormData[] }) {
  const [items, setItems] = useState(categories);
  const [draft, setDraft] = useState<CategoryFormData | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [savedId, setSavedId] = useState<string | null>(null);

  function openEditor(item: CategoryFormData) {
    setDraft({ ...item });
    setError("");
    setSavedId(null);
  }

  function updateField(field: EditableField, value: string) {
    setDraft(current => current ? { ...current, [field]: value } : current);
    setError("");
  }

  function cancel() {
    if (pending) return;
    setDraft(null);
    setError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft || pending) return;
    const item = draft;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/media/api/admin/categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: item.id,
          key: item.key,
          idName: item.idName,
          idDescription: item.idDescription,
          enName: item.enName,
          enDescription: item.enDescription,
        }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setError(result.error ?? "Kategori gagal disimpan.");
        return;
      }
      invalidateAdminData("categories", "articles");
      setItems(current => current.map(row => row.id === item.id ? item : row));
      setSavedId(item.id);
      setDraft(null);
    } catch {
      setError("Terjadi kesalahan. Coba lagi.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="admin-table-wrap admin-category-list">
      <table className="admin-table admin-category-list-table">
        <thead><tr><th>Indonesia</th><th>English</th><th className="admin-category-count">Artikel</th><th className="admin-category-edit-action">Aksi</th></tr></thead>
        <tbody>
          {items.map(item => {
            const editing = draft?.id === item.id;
            return (
              <Fragment key={item.id}>
                <tr className={editing ? "admin-category-row-editing" : ""}>
                  <td><strong className="admin-table-title">{item.idName}</strong><span className="admin-table-subtitle">{item.key}</span></td>
                  <td>{item.enName}</td>
                  <td className="admin-category-count">{item.articleCount.toLocaleString("id-ID")}</td>
                  <td className="admin-category-edit-action">
                    {savedId === item.id && <span className="admin-category-saved" title="Kategori berhasil disimpan" role="status"><CheckCircle2 size={16} /><span className="admin-category-sr-only">Kategori berhasil disimpan.</span></span>}
                    <button className="admin-category-edit-icon" type="button" title={editing ? "Tutup editor" : "Edit " + item.idName} aria-label={editing ? "Tutup editor " + item.idName : "Edit " + item.idName} aria-expanded={editing} aria-controls={editing ? "category-editor-" + item.id : undefined} disabled={pending || Boolean(draft && !editing)} onClick={() => editing ? cancel() : openEditor(item)}>
                      {editing ? <X size={17} /> : <Pencil size={16} />}
                    </button>
                  </td>
                </tr>
                {editing && draft && <tr className="admin-category-editor-row"><td colSpan={4}>
                  <form id={"category-editor-" + item.id} className="admin-category-inline-form" onSubmit={submit}>
                    <fieldset disabled={pending}>
                      <div className="admin-category-fields">
                        <div className="admin-form-field">
                          <label htmlFor={item.id + "-id-name"}>Nama kategori · Indonesia</label>
                          <input id={item.id + "-id-name"} className="admin-input" maxLength={80} required value={draft.idName} onChange={event => updateField("idName", event.target.value)} />
                        </div>
                        <div className="admin-form-field">
                          <label htmlFor={item.id + "-en-name"}>Category name · English</label>
                          <input id={item.id + "-en-name"} className="admin-input" maxLength={80} required value={draft.enName} onChange={event => updateField("enName", event.target.value)} />
                        </div>
                        <div className="admin-form-field">
                          <label htmlFor={item.id + "-id-description"}>Deskripsi · Indonesia</label>
                          <textarea id={item.id + "-id-description"} className="admin-input admin-category-textarea" maxLength={240} rows={3} value={draft.idDescription} onChange={event => updateField("idDescription", event.target.value)} />
                        </div>
                        <div className="admin-form-field">
                          <label htmlFor={item.id + "-en-description"}>Description · English</label>
                          <textarea id={item.id + "-en-description"} className="admin-input admin-category-textarea" maxLength={240} rows={3} value={draft.enDescription} onChange={event => updateField("enDescription", event.target.value)} />
                        </div>
                      </div>
                    </fieldset>
                    {error && <p className="admin-form-error" role="alert">{error}</p>}
                    <div className="admin-category-inline-actions">
                      <button className="admin-button admin-button-secondary" type="button" disabled={pending} onClick={cancel}>Batal</button>
                      <button className="admin-button admin-button-primary" type="submit" disabled={pending}>{pending ? <LoaderCircle size={15} className="admin-login-spinner" /> : <Save size={15} />}{pending ? "Menyimpan..." : "Simpan"}</button>
                    </div>
                  </form>
                </td></tr>}
              </Fragment>
            );
          })}
          {items.length === 0 && <tr><td colSpan={4} className="admin-table-empty">Tidak ada kategori.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
