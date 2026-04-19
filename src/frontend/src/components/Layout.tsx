import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";
import { Layers, LogIn, LogOut, Menu, User, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useContactRequestsForMyParcels } from "../hooks/useBackend";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { to: "/", label: "Marketplace", ocid: "nav.marketplace_link" },
  { to: "/register", label: "Register Land", ocid: "nav.register_link" },
  { to: "/dashboard", label: "My Dashboard", ocid: "nav.dashboard_link" },
];

function NavLink({
  to,
  label,
  ocid,
  onClick,
  badge,
}: {
  to: string;
  label: string;
  ocid: string;
  onClick?: () => void;
  badge?: number;
}) {
  const routerState = useRouterState();
  const isActive = routerState.location.pathname === to;

  return (
    <Link
      to={to}
      onClick={onClick}
      data-ocid={ocid}
      className={`relative font-display font-medium text-sm transition-smooth px-1 py-0.5 flex items-center gap-1.5
        ${
          isActive
            ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full"
            : "text-muted-foreground hover:text-foreground"
        }`}
    >
      {label}
      {badge != null && badge > 0 && (
        <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </Link>
  );
}

export function Layout() {
  const { isAuthenticated, isLoading, login, logout, principalText } =
    useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: receivedRequests = [] } = useContactRequestsForMyParcels();
  const pendingContactCount = receivedRequests.filter(
    (r) => r.status === "Pending",
  ).length;

  const shortPrincipal = principalText
    ? `${principalText.slice(0, 5)}…${principalText.slice(-3)}`
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            data-ocid="nav.logo_link"
            className="flex items-center gap-2 group flex-shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-glow transition-smooth group-hover:scale-105">
              <Layers className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-foreground hidden sm:block">
              Land<span className="text-primary">Chain</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                {...link}
                badge={
                  link.to === "/dashboard" ? pendingContactCount : undefined
                }
              />
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-xs font-mono">
                  <User className="w-3 h-3" />
                  <span>{shortPrincipal}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  data-ocid="nav.logout_button"
                  className="gap-1.5 text-muted-foreground hover:text-destructive transition-smooth"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign out</span>
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={login}
                disabled={isLoading}
                data-ocid="nav.login_button"
                className="btn-primary text-xs px-4 py-2 h-auto gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5" />
                {isLoading ? "Connecting…" : "Connect"}
              </Button>
            )}

            {/* Mobile hamburger */}
            <button
              type="button"
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-muted transition-smooth"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              data-ocid="nav.mobile_menu_toggle"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile nav dropdown */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-card animate-slide-up">
            <nav className="container mx-auto px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  {...link}
                  badge={
                    link.to === "/dashboard" ? pendingContactCount : undefined
                  }
                  onClick={() => setMobileOpen(false)}
                />
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* ── Main Content ────────────────────────────────────────────────── */}
      <main className="flex-1 bg-background">
        <Outlet />
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
                <Layers className="w-3 h-3 text-primary-foreground" />
              </div>
              <span className="font-display font-semibold text-sm text-foreground">
                LandChain
              </span>
              <span className="text-muted-foreground text-xs">
                — Blockchain Land Registry
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-subtle inline-block" />
                Secured on the Internet Computer
              </span>
              <span>
                © {new Date().getFullYear()}. Built with love using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                    typeof window !== "undefined"
                      ? window.location.hostname
                      : "",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline transition-smooth"
                >
                  caffeine.ai
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
