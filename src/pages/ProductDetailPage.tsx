import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { getProductById, products } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';
import { 
  Star, Heart, ShoppingCart, Minus, Plus, Truck, Shield, 
  RotateCcw, ChevronLeft, Check 
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = id ? getProductById(id) : undefined;

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="font-display text-2xl font-bold mb-4">Product Not Found</h1>
          <Link to="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`, {
      description: `Quantity: ${quantity}`,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.isLivePet && (
              <span className="absolute top-4 left-4 badge-category bg-primary text-primary-foreground">
                Live Pet
              </span>
            )}
          </div>

          {/* Product Info */}
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
              {product.subCategory.replace(/-/g, ' ')}
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-5 h-5',
                      i < Math.floor(product.rating) ? 'text-secondary fill-secondary' : 'text-border'
                    )}
                  />
                ))}
              </div>
              <span className="text-muted-foreground">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-display text-4xl font-bold text-foreground">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-muted-foreground mb-6">{product.description}</p>

            {/* Pet Details */}
            {product.petDetails && (
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-xl mb-6">
                {product.petDetails.breed && (
                  <div>
                    <span className="text-xs text-muted-foreground">Breed</span>
                    <p className="font-medium">{product.petDetails.breed}</p>
                  </div>
                )}
                {product.petDetails.age && (
                  <div>
                    <span className="text-xs text-muted-foreground">Age</span>
                    <p className="font-medium">{product.petDetails.age}</p>
                  </div>
                )}
                {product.petDetails.gender && (
                  <div>
                    <span className="text-xs text-muted-foreground">Gender</span>
                    <p className="font-medium">{product.petDetails.gender}</p>
                  </div>
                )}
                {product.petDetails.careLevel && (
                  <div>
                    <span className="text-xs text-muted-foreground">Care Level</span>
                    <p className="font-medium">{product.petDetails.careLevel}</p>
                  </div>
                )}
                {product.petDetails.vaccinated && (
                  <div className="col-span-2 flex items-center gap-2 text-success">
                    <Check className="w-4 h-4" />
                    <span className="font-medium">Vaccinated</span>
                  </div>
                )}
              </div>
            )}

            {/* Aquarium Details */}
            {product.aquariumDetails && (
              <div className="grid grid-cols-2 gap-4 p-4 bg-aqua-light rounded-xl mb-6">
                {product.aquariumDetails.tankSize && (
                  <div>
                    <span className="text-xs text-muted-foreground">Tank Size</span>
                    <p className="font-medium">{product.aquariumDetails.tankSize}</p>
                  </div>
                )}
                {product.aquariumDetails.waterType && (
                  <div>
                    <span className="text-xs text-muted-foreground">Water Type</span>
                    <p className="font-medium">{product.aquariumDetails.waterType}</p>
                  </div>
                )}
                {product.aquariumDetails.temperament && (
                  <div>
                    <span className="text-xs text-muted-foreground">Temperament</span>
                    <p className="font-medium">{product.aquariumDetails.temperament}</p>
                  </div>
                )}
              </div>
            )}

            {/* Stock */}
            <p className={cn(
              'mb-6 font-medium',
              product.stock > 5 ? 'text-success' : 'text-accent'
            )}>
              {product.stock > 0 ? (
                product.stock > 5 ? '✓ In Stock' : `Only ${product.stock} left!`
              ) : (
                'Out of Stock'
              )}
            </p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium">Quantity:</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-8">
              <Button onClick={handleAddToCart} variant="hero" size="lg" className="flex-1">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </Button>
              <Button onClick={handleBuyNow} variant="warm" size="lg" className="flex-1">
                Buy Now
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="w-5 h-5" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-xl">
              <div className="flex flex-col items-center text-center">
                <Truck className="w-6 h-6 text-primary mb-2" />
                <span className="text-xs font-medium">Free Shipping</span>
                <span className="text-xs text-muted-foreground">Orders $50+</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <Shield className="w-6 h-6 text-primary mb-2" />
                <span className="text-xs font-medium">Health Guarantee</span>
                <span className="text-xs text-muted-foreground">30 Days</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <RotateCcw className="w-6 h-6 text-primary mb-2" />
                <span className="text-xs font-medium">Easy Returns</span>
                <span className="text-xs text-muted-foreground">14 Days</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="section-title mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
