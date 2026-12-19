"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  FolderOpen,
  Image as ImageIcon,
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AdminNavLink } from "@media/components/admin-nav-link";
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
  const [collapsed, setCollapsed] = useState(false);
  const toggleLabel = collapsed ? "Buka sidebar" : "Tutup sidebar";

  return (
    <aside className="admin-sidebar" data-collapsed={collapsed}>
      <div className="admin-brand">
        <Link className="admin-wordmark" href="/" prefetch={false} aria-label="Beranda Asakai" title="Beranda Asakai">
          <span className="admin-wordmark-name">asakai<span>.</span></span>
          <span className="admin-wordmark-name admin-wordmark-compact" aria-hidden="true">a<span>.</span></span>
          <span className="admin-wordmark-subtitle">MEDIA ADMIN</span>
        </Link>
        <button className="admin-sidebar-toggle" type="button" aria-label={toggleLabel}
          aria-expanded={!collapsed} aria-controls="admin-navigation" title={toggleLabel}
          onClick={() => setCollapsed(value => !value)}>
          {collapsed ? <ChevronRight size={20} aria-hidden="true" /> : <ChevronLeft size={20} aria-hidden="true" />}
        </button>
      </div>

      <p className="admin-label">Workspace</p>
      <nav className="admin-nav" id="admin-navigation" aria-label="Admin navigation">
        {(isSuperAdmin ? [...items, { label: "Pengguna", href: "/admin/users", icon: Users, disabled: false }] : items).map(({ label, href, icon: Icon, disabled }) =>
          disabled ? (
            <span className="admin-nav-item admin-nav-item-disabled" aria-disabled="true" aria-label={label} title={label} key={label}>
              <Icon size={16} aria-hidden="true" /><span className="admin-nav-label">{label}</span><span className="admin-soon">Soon</span>
            </span>
          ) : (
            <AdminNavLink href={href} label={label} prefetch={href !== "/admin/media"} key={label}>
              <Icon size={16} aria-hidden="true" /><span className="admin-nav-label">{label}</span>
            </AdminNavLink>
          ),
        )}
      </nav>

      <div className="admin-sidebar-bottom">
        <span className="admin-sidebar-caption">Asakai Media CMS<br />Version 1.0 · Editorial</span>
        <AdminSignOutButton />
      </div>
    </aside>
  );
}
