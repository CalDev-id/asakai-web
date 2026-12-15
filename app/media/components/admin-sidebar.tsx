import Link from "@media/components/media-link";
import {
  BookOpen,
  FolderOpen,
  Image as ImageIcon,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AdminSignOutButton } from "@media/components/admin-signout-button";

const items = [
  { label: "Ringkasan", href: "/admin", icon: LayoutDashboard, disabled: false },
  { label: "Artikel", href: "/admin/articles", icon: BookOpen, disabled: false },
  { label: "Kategori", href: "/admin/categories", icon: FolderOpen, disabled: false },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon, disabled: false },
  { label: "Pengaturan", href: "/admin/settings", icon: Settings, disabled: false },
  { label: "Keamanan", href: "#", icon: ShieldCheck, disabled: true },
];

export function AdminSidebar({ isSuperAdmin = false }: { isSuperAdmin?: boolean }) {
  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <Link className="brand" href="/admin">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>
            <span className="brand-name">ASAKAI</span>
            <span className="brand-subtitle">ADMIN WORKSPACE</span>
          </span>
        </Link>
      </div>

      <p className="admin-label">Workspace</p>
      <nav className="admin-nav" aria-label="Admin navigation">
        {(isSuperAdmin ? [...items, { label: "Pengguna", href: "/admin/users", icon: Users, disabled: false }] : items).map(({ label, href, icon: Icon, disabled }) =>
          disabled ? (
            <span className="admin-nav-item admin-nav-item-disabled" aria-disabled="true" key={label}>
              <Icon size={16} />{label}<span className="admin-soon">Soon</span>
            </span>
          ) : (
            <Link
              className={"admin-nav-item" + (href === "/admin" ? " admin-nav-item-active" : "")}
              href={href}
              // Full prefetch avoids waiting for remote HomeServer data after a click.
              // The media audit is intentionally excluded because it scans article content.
              prefetch={href !== "/admin/media"}
              key={label}
            >
              <Icon size={16} />{label}
            </Link>
          ),
        )}
      </nav>

      <div className="admin-sidebar-bottom">
        Asakai Media CMS<br />
        Version 1.0 · Editorial
        <AdminSignOutButton />
      </div>
    </aside>
  );
}
