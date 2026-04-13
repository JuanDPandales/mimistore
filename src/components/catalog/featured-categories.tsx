interface FeaturedCategoriesProps {
  categories: string[];
  selected: string[];
  onToggle: (cat: string) => void;
}

export function FeaturedCategories({
  categories,
  selected,
  onToggle,
}: FeaturedCategoriesProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-10">
      <button
        onClick={() => {
          if (selected.length > 0) selected.forEach(onToggle);
        }}
        className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-300 border ${
          selected.length === 0
            ? "border-(--color-text-heading) bg-(--color-text-heading) text-white shadow-sm"
            : "border-border text-(--color-earth-medium) hover:border-(--color-earth-warm) hover:text-(--color-earth-warm)"
        }`}
      >
        Todo
      </button>
      {categories.map((cat) => {
        const isActive = selected.includes(cat);
        return (
          <button
            key={cat}
            onClick={() => onToggle(cat)}
            className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-300 border cursor-pointer ${
              isActive
                ? "border-(--color-text-heading) bg-(--color-text-heading) text-white shadow-sm"
                : "border-border text-(--color-earth-medium) hover:border-(--color-earth-warm) hover:text-(--color-earth-warm)"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
