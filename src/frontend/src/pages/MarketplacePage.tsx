import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  ChevronDown,
  ChevronUp,
  Grid3X3,
  LayoutList,
  MapPin,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { ParcelCard } from "../components/ParcelCard";
import { PriceDisplay } from "../components/PriceDisplay";
import { StatusBadge } from "../components/StatusBadge";
import { useAllParcels } from "../hooks/useBackend";
import type { LandParcel, ParcelStatus } from "../types";

// ─── Types ────────────────────────────────────────────────────────────────────
type ViewMode = "grid" | "list";
type StatusFilter = ParcelStatus | "All";

const STATUS_OPTIONS: StatusFilter[] = ["All", "Available", "Pending", "Sold"];

// ─── Stats bar data ───────────────────────────────────────────────────────────
function deriveStats(parcels: LandParcel[]) {
  return {
    total: parcels.length,
    available: parcels.filter((p) => p.status === "Available").length,
    sold: parcels.filter((p) => p.status === "Sold").length,
    totalVolume: parcels.reduce((sum, p) => sum + Number(p.price), 0),
  };
}

// ─── Skeleton card ────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="card-elevated overflow-hidden">
      <Skeleton className="h-40 w-full rounded-none" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-5 w-1/3" />
      </div>
    </div>
  );
}

// ─── List row ─────────────────────────────────────────────────────────────────
function ParcelListRow({
  parcel,
  index,
}: { parcel: LandParcel; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link
        to="/land/$id"
        params={{ id: parcel.id.toString() }}
        data-ocid={`marketplace.list.item.${index + 1}`}
        className="flex items-center gap-4 p-4 card-elevated mb-2 group hover:border-primary"
      >
        <div className="w-20 h-16 rounded-md overflow-hidden shrink-0 bg-muted">
          {parcel.imageUrl ? (
            <img
              src={parcel.imageUrl}
              alt={parcel.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <MapPin className="w-5 h-5 text-muted-foreground" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-xs font-semibold text-primary">
              {parcel.title}
            </span>
            <StatusBadge status={parcel.status} />
          </div>
          <p className="font-display font-semibold text-sm text-foreground truncate">
            {parcel.locationDescription}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {parcel.sizeAcres} acres
          </p>
        </div>
        <div className="text-right shrink-0">
          <PriceDisplay amount={parcel.price} size="md" />
        </div>
      </Link>
    </motion.div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function MarketplacePage() {
  const { data: parcels = [], isLoading } = useAllParcels();

  // Filter state
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minAcres, setMinAcres] = useState("");
  const [maxAcres, setMaxAcres] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const stats = useMemo(() => deriveStats(parcels), [parcels]);

  // Derived filtered list
  const filtered = useMemo(() => {
    let result = [...parcels];

    if (search.trim()) {
      const lower = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.locationDescription.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower),
      );
    }

    if (statusFilter !== "All") {
      result = result.filter((p) => p.status === statusFilter);
    }

    const minP = minPrice ? Number(minPrice) : null;
    const maxP = maxPrice ? Number(maxPrice) : null;
    if (minP !== null) result = result.filter((p) => Number(p.price) >= minP);
    if (maxP !== null) result = result.filter((p) => Number(p.price) <= maxP);

    const minA = minAcres ? Number(minAcres) : null;
    const maxA = maxAcres ? Number(maxAcres) : null;
    if (minA !== null) result = result.filter((p) => p.sizeAcres >= minA);
    if (maxA !== null) result = result.filter((p) => p.sizeAcres <= maxA);

    return result;
  }, [parcels, search, statusFilter, minPrice, maxPrice, minAcres, maxAcres]);

  const hasActiveFilters =
    search ||
    statusFilter !== "All" ||
    minPrice ||
    maxPrice ||
    minAcres ||
    maxAcres;

  function clearFilters() {
    setSearch("");
    setStatusFilter("All");
    setMinPrice("");
    setMaxPrice("");
    setMinAcres("");
    setMaxAcres("");
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        data-ocid="marketplace.hero.section"
        className="relative overflow-hidden bg-card border-b border-border"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/marketplace-hero.dim_1200x500.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/50 to-transparent" />

        {/* Blockchain grid overlay */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(oklch(0.68 0.14 196) 1px, transparent 1px), linear-gradient(90deg, oklch(0.68 0.14 196) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-secondary" />
              <span className="text-secondary font-mono text-sm font-semibold tracking-wider uppercase">
                Blockchain-Verified Land Registry
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground leading-tight mb-4">
              Own Land. <span className="text-primary">On-Chain.</span> Forever.
            </h1>
            <p className="text-muted-foreground text-lg mb-8 max-w-lg">
              Discover, verify, and acquire tokenized land parcels secured by
              blockchain immutability. Transparent ownership. Instant
              settlement.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById("parcels")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="marketplace.hero.browse_cta"
                className="btn-primary gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                Browse Marketplace
              </button>
              <Link
                to="/register"
                data-ocid="marketplace.hero.register_cta"
                className="btn-secondary gap-2"
              >
                <MapPin className="w-4 h-4" />
                Register Land
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ─────────────────────────────────────────────────────── */}
      <section
        data-ocid="marketplace.stats.section"
        className="border-b border-border bg-muted/40"
      >
        <div className="container mx-auto px-4 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                icon: <Grid3X3 className="w-5 h-5 text-primary" />,
                label: "Total Parcels",
                value: stats.total,
                suffix: "",
              },
              {
                icon: <TrendingUp className="w-5 h-5 text-secondary" />,
                label: "Available",
                value: stats.available,
                suffix: " listings",
              },
              {
                icon: <BarChart3 className="w-5 h-5 text-primary" />,
                label: "Total Sales",
                value: stats.sold,
                suffix: " completed",
              },
              {
                icon: <Sparkles className="w-5 h-5 text-secondary" />,
                label: "Market Volume",
                value: `${(stats.totalVolume / 1000).toFixed(0)}K`,
                suffix: " TBK",
              },
            ].map(({ icon, label, value, suffix }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border"
              >
                <div className="p-2 rounded-md bg-muted shrink-0">{icon}</div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground truncate">
                    {label}
                  </p>
                  <p className="font-display font-bold text-foreground text-lg leading-tight">
                    {value}
                    <span className="text-xs text-muted-foreground font-normal">
                      {suffix}
                    </span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Parcels section ───────────────────────────────────────────────── */}
      <section
        id="parcels"
        data-ocid="marketplace.parcels.section"
        className="container mx-auto px-4 py-8"
      >
        {/* Search + controls bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by title, location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-ocid="marketplace.search_input"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => setFiltersOpen((v) => !v)}
            data-ocid="marketplace.filters.toggle"
            className="gap-2 shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {hasActiveFilters && (
              <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                ●
              </Badge>
            )}
            {filtersOpen ? (
              <ChevronUp className="w-3 h-3" />
            ) : (
              <ChevronDown className="w-3 h-3" />
            )}
          </Button>
          {/* View toggle */}
          <div className="flex gap-1 border border-border rounded-lg p-1 bg-card shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              data-ocid="marketplace.view.grid_toggle"
              className={`p-1.5 rounded-md transition-smooth ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              aria-label="Grid view"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              data-ocid="marketplace.view.list_toggle"
              className={`p-1.5 rounded-md transition-smooth ${viewMode === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              aria-label="List view"
            >
              <LayoutList className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Expanded filter panel */}
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            data-ocid="marketplace.filters.panel"
            className="mb-4 p-4 bg-card border border-border rounded-lg space-y-4 overflow-hidden"
          >
            {/* Status filter */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
                Status
              </p>
              <div className="flex flex-wrap gap-2">
                {STATUS_OPTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatusFilter(s)}
                    data-ocid={`marketplace.filter.status.${s.toLowerCase()}`}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border transition-smooth ${
                      statusFilter === s
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Price range */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">
                  Min Price (TBK)
                </p>
                <Input
                  type="number"
                  placeholder="e.g. 5000"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  data-ocid="marketplace.filter.min_price"
                  min={0}
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">
                  Max Price (TBK)
                </p>
                <Input
                  type="number"
                  placeholder="e.g. 50000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  data-ocid="marketplace.filter.max_price"
                  min={0}
                />
              </div>
            </div>

            {/* Size range */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">
                  Min Size (acres)
                </p>
                <Input
                  type="number"
                  placeholder="e.g. 0.5"
                  value={minAcres}
                  onChange={(e) => setMinAcres(e.target.value)}
                  data-ocid="marketplace.filter.min_acres"
                  min={0}
                  step={0.1}
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">
                  Max Size (acres)
                </p>
                <Input
                  type="number"
                  placeholder="e.g. 10"
                  value={maxAcres}
                  onChange={(e) => setMaxAcres(e.target.value)}
                  data-ocid="marketplace.filter.max_acres"
                  min={0}
                  step={0.1}
                />
              </div>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                data-ocid="marketplace.filters.clear_button"
                className="flex items-center gap-1 text-xs text-destructive hover:underline"
              >
                <X className="w-3 h-3" />
                Clear all filters
              </button>
            )}
          </motion.div>
        )}

        {/* Results count */}
        <div className="flex items-center justify-between mb-5">
          <div
            className="text-sm text-muted-foreground"
            data-ocid="marketplace.results.count"
          >
            {isLoading ? (
              <Skeleton className="h-4 w-28 inline-block" />
            ) : (
              <>
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                parcel{filtered.length !== 1 ? "s" : ""} found
                {hasActiveFilters && (
                  <span className="ml-1 text-primary">
                    (filtered from {parcels.length})
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        {/* Loading skeletons */}
        {isLoading && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            data-ocid="marketplace.loading_state"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders have no stable identity
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            data-ocid="marketplace.empty_state"
            className="text-center py-20 px-4"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-5">
              <MapPin className="w-9 h-9 text-muted-foreground" />
            </div>
            <h3 className="font-display font-bold text-xl text-foreground mb-2">
              No parcels found
            </h3>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs mx-auto">
              No land parcels match your current filters. Try adjusting your
              search criteria.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              data-ocid="marketplace.empty_state.clear_button"
              className="btn-primary"
            >
              Clear Filters
            </button>
          </motion.div>
        )}

        {/* Grid view */}
        {!isLoading && filtered.length > 0 && viewMode === "grid" && (
          <div
            data-ocid="marketplace.grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.map((parcel, i) => (
              <motion.div
                key={parcel.id.toString()}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
              >
                <ParcelCard parcel={parcel} index={i} />
              </motion.div>
            ))}
          </div>
        )}

        {/* List view */}
        {!isLoading && filtered.length > 0 && viewMode === "list" && (
          <div data-ocid="marketplace.list">
            {filtered.map((parcel, i) => (
              <ParcelListRow
                key={parcel.id.toString()}
                parcel={parcel}
                index={i}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
