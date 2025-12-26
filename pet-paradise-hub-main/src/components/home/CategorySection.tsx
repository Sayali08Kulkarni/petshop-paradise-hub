import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/data/products';

const categoryImages: Record<string, string> = {
  pets: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600',
  aquarium: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600',
  food: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600',
  accessories: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600',
};

export function CategorySection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title mb-4">Shop by Category</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse our carefully curated selection of pets and supplies
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/${category.id}`}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={categoryImages[category.id]}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span className="text-4xl mb-2">{category.icon}</span>
                <h3 className="font-display text-xl md:text-2xl font-bold text-primary-foreground mb-1">
                  {category.name}
                </h3>
                <p className="text-primary-foreground/70 text-sm mb-3">
                  {category.description}
                </p>
                <div className="flex items-center text-secondary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Shop Now <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
