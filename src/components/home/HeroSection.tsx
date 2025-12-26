import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-aqua/5" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-aqua/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              New Arrivals Every Week
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
              Find Your
              <span className="block gradient-text">Perfect Pet</span>
              Companion
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Discover a world of adorable pets, colorful aquariums, and premium supplies. 
              Your journey to pet parenthood starts here.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/pets">
                <Button variant="hero" size="xl">
                  Explore Pets
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/aquarium">
                <Button variant="aqua" size="xl">
                  View Aquarium
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12">
              {[
                { value: '500+', label: 'Happy Pets' },
                { value: '1000+', label: 'Products' },
                { value: '4.9★', label: 'Rating' },
              ].map(stat => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Grid */}
          <div className="hidden lg:grid grid-cols-2 gap-4 animate-slide-up">
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden shadow-medium aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600"
                  alt="Happy dog"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                <span className="absolute bottom-4 left-4 text-primary-foreground font-display font-semibold text-lg">
                  Dogs 🐕
                </span>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-medium aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?w=600"
                  alt="Tropical fish"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                <span className="absolute bottom-4 left-4 text-primary-foreground font-display font-semibold text-lg">
                  Fish 🐠
                </span>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="relative rounded-2xl overflow-hidden shadow-medium aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600"
                  alt="Cute cat"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                <span className="absolute bottom-4 left-4 text-primary-foreground font-display font-semibold text-lg">
                  Cats 🐱
                </span>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-medium aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=600"
                  alt="Colorful parrot"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                <span className="absolute bottom-4 left-4 text-primary-foreground font-display font-semibold text-lg">
                  Birds 🦜
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
