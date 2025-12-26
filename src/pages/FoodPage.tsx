import { useState, useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { products } from '@/data/products';
import { Search } from 'lucide-react';

const foodTypes = [
  { id: 'dog-food', name: 'Dog Food', emoji: '🐕' },
  { id: 'cat-food', name: 'Cat Food', emoji: '🐱' },
  { id: 'fish-food', name: 'Fish Food', emoji: '🐟' },
  { id: 'bird-food', name: 'Bird Food', emoji: '🦜' },
];

export default function FoodPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const foodProducts = useMemo(() => {
    return products.filter(p => p.category === 'food');
  }, []);

  const filteredProducts = useMemo(() => {
    return foodProducts.filter(product => {
      const matchesType = !selectedType || product.subCategory === selectedType;
      const matchesSearch = !searchQuery || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [foodProducts, selectedType, searchQuery]);

  return (
    <Layout>
      <section className="relative py-16 bg-gradient-to-r from-secondary/20 to-petOrange-light">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Premium Pet Food 🍖
            </h1>
            <p className="text-lg text-muted-foreground">
              Nutritious and delicious food to keep your pets healthy and happy.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search food..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedType === null ? 'warm' : 'outline'}
                size="sm"
                onClick={() => setSelectedType(null)}
              >
                All Food
              </Button>
              {foodTypes.map(type => (
                <Button
                  key={type.id}
                  variant={selectedType === type.id ? 'warm' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedType(type.id)}
                >
                  {type.emoji} {type.name}
                </Button>
              ))}
            </div>
          </div>

          <p className="text-muted-foreground mb-6">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-4xl mb-4">🔍</p>
              <h3 className="font-display text-xl font-semibold mb-2">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your search</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
