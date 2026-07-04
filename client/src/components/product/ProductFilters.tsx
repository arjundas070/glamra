import { Search, SlidersHorizontal } from 'lucide-react';

interface ProductFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  sort: string;
  onSortChange: (value: string) => void;
  colors: string[];
  selectedColor: string;
  onColorChange: (value: string) => void;
  featuredOnly: boolean;
  onFeaturedChange: (value: boolean) => void;
}

export default function ProductFilters({
  search,
  onSearchChange,
  sort,
  onSortChange,
  colors,
  selectedColor,
  onColorChange,
  featuredOnly,
  onFeaturedChange,
}: ProductFiltersProps) {
  return (
    <div className="bg-card rounded-2xl p-8 luxury-shadow">
      <div className="flex items-center gap-2 mb-6">
        <SlidersHorizontal className="w-5 h-5 text-primary" />
        <h3 className="font-heading text-lg">Filter & Sort</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-light" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-primary/10 bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>

        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full px-4 py-3.5 rounded-2xl border border-primary/10 bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
        >
          <option value="displayOrder">Default Order</option>
          <option value="name">Name A-Z</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="newest">Newest First</option>
        </select>

        <select
          value={selectedColor}
          onChange={(e) => onColorChange(e.target.value)}
          className="w-full px-4 py-3.5 rounded-2xl border border-primary/10 bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
        >
          <option value="">All Colors</option>
          {colors.map((color) => (
            <option key={color} value={color}>
              {color}
            </option>
          ))}
        </select>

        <label className="flex items-center gap-3 px-4 py-3.5 cursor-pointer bg-background rounded-2xl border border-primary/10">
          <input
            type="checkbox"
            checked={featuredOnly}
            onChange={(e) => onFeaturedChange(e.target.checked)}
            className="w-4 h-4 rounded accent-primary"
          />
          <span className="text-sm text-text">Featured Only</span>
        </label>
      </div>
    </div>
  );
}
