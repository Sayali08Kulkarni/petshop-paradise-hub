import { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { searchProducts } from '@/data/products';
import { Search } from 'lucide-react';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const results = useMemo(() => {
    return query ? searchProducts(query) : [];
  }, [query]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Search className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
          <h1 className="font-display text-3xl font-bold mb-2">
            {query ? `Results for "${query}"` : 'Search'}
          </h1>
          <p className="text-muted-foreground">
            {results.length} {results.length === 1 ? 'product' : 'products'} found
          </p>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((product, index) => (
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
            <p className="text-6xl mb-4">🔍</p>
            <h2 className="font-display text-2xl font-bold mb-2">No results found</h2>
            <p className="text-muted-foreground mb-8">
              Try searching for something else or browse our categories
            </p>
            <Link to="/pets">
              <Button variant="hero">Browse Pets</Button>
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}
