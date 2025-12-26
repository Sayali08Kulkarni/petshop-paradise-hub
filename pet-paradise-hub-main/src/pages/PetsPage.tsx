import { useState, useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { products, petTypes } from '@/data/products';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PetsPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<'all' | 'low' | 'mid' | 'high'>('all');

  const petProducts = useMemo(() => {
    return products.filter(p => p.category === 'pets');
  }, []);

  const filteredProducts = useMemo(() => {
    return petProducts.filter(product => {
      const matchesType = !selectedType || product.subCategory === selectedType;
      const matchesSearch = !searchQuery || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchesPrice = true;
      if (priceRange === 'low') matchesPrice = product.price < 500;
      else if (priceRange === 'mid') matchesPrice = product.price >= 500 && product.price < 1500;
      else if (priceRange === 'high') matchesPrice = product.price >= 1500;

      return matchesType && matchesSearch && matchesPrice;
    });
  }, [petProducts, selectedType, searchQuery, priceRange]);

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative py-16 bg-gradient-to-r from-petOrange-light to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Find Your Perfect Pet 🐾
            </h1>
            <p className="text-lg text-muted-foreground">
              Browse our selection of healthy, happy pets waiting for their forever homes.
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
                placeholder="Search pets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Pet Type Filter */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedType === null ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedType(null)}
              >
                All Pets
              </Button>
              {petTypes.map(type => (
                <Button
                  key={type.id}
                  variant={selectedType === type.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedType(type.id)}
                >
                  {type.emoji} {type.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div className="flex items-center gap-4 mb-8">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Price:</span>
            <div className="flex gap-2">
              {[
                { value: 'all', label: 'All' },
                { value: 'low', label: 'Under $500' },
                { value: 'mid', label: '$500 - $1500' },
                { value: 'high', label: '$1500+' },
              ].map(option => (
                <Button
                  key={option.value}
                  variant={priceRange === option.value ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setPriceRange(option.value as typeof priceRange)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <p className="text-muted-foreground mb-6">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'pet' : 'pets'}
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
              <h3 className="font-display text-xl font-semibold mb-2">No pets found</h3>
              <p className="text-muted-foreground">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
