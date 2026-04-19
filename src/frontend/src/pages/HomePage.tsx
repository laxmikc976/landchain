import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ChevronRight,
  Globe,
  MapPin,
  Search,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { ParcelCard } from "../components/ParcelCard";
import { useAllParcels } from "../hooks/useBackend";
import type { ParcelStatus } from "../types";

const FILTERS: { label: string; value: ParcelStatus | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Available", value: "Available" },
  { label: "Pending", value: "Pending" },
  { label: "Sold", value: "Sold" },
];

const FEATURES = [
  {
    icon: Shield,
    title: "Immutable Records",
    desc: "Every land registration is permanently recorded on the Internet Computer blockchain — tamper-proof and transparent.",
  },
  {
    icon: Zap,
    title: "Instant Transfers",
    desc: "Smart contract-powered ownership transfers settle in seconds with full cryptographic verification.",
  },
  {
    icon: Globe,
    title: "Global Marketplace",
    desc: "Buy, sell, and discover land parcels worldwide with complete ownership history and verified documents.",
  },
  {
    icon: TrendingUp,
    title: "Price Transparency",
    desc: "Full transaction history on-chain ensures fair market pricing with no hidden fees.",
  },
];

export function HomePage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<ParcelStatus | "All">("All");
  const { data: parcels = [], isLoading } = useAllParcels();

  const filtered = parcels.filter((p) => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.locationDescription.toLowerCase().includes(search.toLowerCase());
    const matchStatus = activeFilter === "All" || p.status === activeFilter;
    return matchSearch && matchStatus;
  });

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-card border-b border-border">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-secondary/10 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 font-mono text-xs animate-fade-in">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mr-1.5 animate-pulse-subtle inline-block" />
              Powered by Internet Computer Blockchain
            </Badge>

            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground leading-tight animate-slide-up">
              Land Registry,
              <br />
              <span className="text-primary">Reimagined</span> on Chain
            </h1>

            <p
              className="mt-4 text-muted-foreground text-lg max-w-xl animate-slide-up"
              style={{ animationDelay: "0.1s", animationFillMode: "both" }}
            >
              Register, discover, and trade land parcels with full blockchain
              transparency. Every transaction immutably recorded. Every
              ownership verified.
            </p>

            <div
              className="mt-8 flex flex-col sm:flex-row gap-3 animate-slide-up"
              style={{ animationDelay: "0.2s", animationFillMode: "both" }}
            >
              <Link to="/register">
                <Button
                  className="btn-primary gap-2"
                  data-ocid="hero.register_button"
                >
                  Register Land
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button
                  variant="outline"
                  className="gap-2 border-border"
                  data-ocid="hero.dashboard_button"
                >
                  My Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features strip ───────────────────────────────────────────── */}
      <section className="bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="flex gap-3 animate-slide-up"
                style={{
                  animationDelay: `${i * 0.1}s`,
                  animationFillMode: "both",
                }}
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mt-0.5">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sm text-foreground">
                    {f.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Marketplace ──────────────────────────────────────────────── */}
      <section className="bg-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Land Marketplace
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                {parcels.length} parcels registered on-chain
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search parcels…"
                className="pl-9"
                data-ocid="marketplace.search_input"
              />
            </div>
          </div>

          {/* Status filters */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {FILTERS.map((f) => (
              <button
                type="button"
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                data-ocid={`marketplace.filter.${f.value.toLowerCase()}`}
                className={`px-4 py-1.5 rounded-full text-xs font-mono font-semibold border transition-smooth
                  ${
                    activeFilter === f.value
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-muted-foreground border-border hover:border-primary/50"
                  }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-56 rounded-lg" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="py-20 text-center space-y-3"
              data-ocid="marketplace.empty_state"
            >
              <MapPin className="w-10 h-10 text-muted-foreground mx-auto" />
              <p className="font-display font-semibold text-foreground">
                No parcels found
              </p>
              <p className="text-muted-foreground text-sm">
                Try adjusting your search or filters
              </p>
              <Link to="/register">
                <Button
                  className="btn-primary mt-2"
                  data-ocid="marketplace.register_cta_button"
                >
                  Register a Parcel
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((parcel, i) => (
                <ParcelCard
                  key={parcel.id.toString()}
                  parcel={parcel}
                  index={i}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
