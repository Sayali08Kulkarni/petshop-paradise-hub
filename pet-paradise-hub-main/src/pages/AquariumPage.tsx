import { useState, useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { products, aquariumTypes } from '@/data/products';
import { Search, Fish, Waves } from 'lucide-react';

export default function AquariumPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const aquariumProducts = useMemo(() => {
    return products.filter(p => p.category === 'aquarium');
  }, []);

  const filteredProducts = useMemo(() => {
    return aquariumProducts.filter(product => {
      const matchesType = !selectedType || product.subCategory === selectedType;
      const matchesSearch = !searchQuery || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [aquariumProducts, selectedType, searchQuery]);

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative py-16 bg-gradient-to-r from-aqua-light to-aqua/20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Waves className="absolute top-10 right-10 w-32 h-32 text-aqua animate-float" />
          <Fish className="absolute bottom-10 left-10 w-24 h-24 text-aqua animate-float" style={{ animationDelay: '1s' }} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Aquarium World 🐠
            </h1>
            <p className="text-lg text-muted-foreground">
              Create your underwater paradise with our tropical fish, tanks, and premium supplies.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search aquarium products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedType === null ? 'aqua' : 'outline'}
                size="sm"
                onClick={() => setSelectedType(null)}
              >
                All
              </Button>
              {aquariumTypes.map(type => (
                <Button
                  key={type.id}
                  variant={selectedType === type.id ? 'aqua' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedType(type.id)}
                >
                  {type.emoji} {type.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <p className="text-muted-foreground mb-6">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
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
