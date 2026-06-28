export type UserRole = "visitor" | "member" | "admin";

export interface User {
  id: string;
  email: string;
  role: UserRole;
  displayName: string;
  avatarUrl?: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  badge?: string;
  children?: NavItem[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface CommandPaletteItem {
  id: string;
  label: string;
  href?: string;
  action?: () => void;
  group: string;
  keywords?: string[];
}

export interface ModalConfig {
  id: string;
  title?: string;
  description?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export interface ToastConfig {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "error" | "warning";
  duration?: number;
}

export interface PageMeta {
  title: string;
  description?: string;
}
