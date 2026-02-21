import { Button } from '@/components/ui/button';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

const categories = [
  { value: null, label: 'All Songs' },
  { value: 'worship', label: 'Worship' },
  { value: 'praise', label: 'Praise' },
  { value: 'devotional', label: 'Devotional' },
];

export default function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {categories.map((category) => (
        <Button
          key={category.value || 'all'}
          onClick={() => onCategoryChange(category.value)}
          variant={selectedCategory === category.value ? 'default' : 'outline'}
          size="sm"
          className={
            selectedCategory === category.value
              ? 'bg-primary hover:bg-primary/90'
              : 'hover:bg-accent'
          }
        >
          {category.label}
        </Button>
      ))}
    </div>
  );
}

