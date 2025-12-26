import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Waves, Fish, Droplets } from 'lucide-react';

export function AquariumBanner() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-aqua opacity-10" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-[10%] animate-float" style={{ animationDelay: '0s' }}>
            <Fish className="w-12 h-12 text-aqua/30" />
          </div>
          <div className="absolute top-1/3 right-[15%] animate-float" style={{ animationDelay: '1s' }}>
            <Droplets className="w-8 h-8 text-aqua/20" />
          </div>
          <div className="absolute bottom-1/4 left-[20%] animate-float" style={{ animationDelay: '2s' }}>
            <Waves className="w-10 h-10 text-aqua/25" />
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 bg-aqua/20 rounded-3xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800"
                alt="Beautiful aquarium"
                className="relative rounded-3xl shadow-medium w-full"
              />
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-aqua/20 text-aqua px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Waves className="w-4 h-4" />
              Aquarium World
            </div>
            
            <h2 className="section-title mb-6">
              Dive Into Our
              <span className="block text-aqua">Aquarium Collection</span>
            </h2>
            
            <p className="text-muted-foreground mb-6 text-lg">
              From vibrant tropical fish to complete tank setups, create your underwater paradise. 
              Our experts are here to help you build the perfect aquatic ecosystem.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                'Freshwater & Saltwater Fish',
                'Premium Tanks & Filters',
                'Live Plants & Decorations',
                'Expert Care Guides',
              ].map(item => (
                <li key={item} className="flex items-center gap-3 text-foreground">
                  <span className="w-6 h-6 rounded-full bg-aqua/20 flex items-center justify-center">
                    <Fish className="w-3 h-3 text-aqua" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <Link to="/aquarium">
              <Button variant="aqua" size="lg">
                Explore Aquarium
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
