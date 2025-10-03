import { useEffect, useState } from 'react';
import { ArrowRight, Star, Shield, Truck, Heart, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ProductCard from '@/components/ProductCard';
import { Link } from 'react-router-dom';
import { productsAPI } from '@/lib/api';
import heroBanner from '@/assets/cv3.png';
import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsVisible(true);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.scroll-reveal').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Fetch featured products (robust shape handling)
  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        const response = await productsAPI.getFeatured();

        // Handle common API shapes safely
        const raw = response?.data;
        const items =
          Array.isArray(raw) ? raw :
          Array.isArray(raw?.data) ? raw.data :
          Array.isArray(raw?.items) ? raw.items :
          Array.isArray(raw?.products) ? raw.products :
          [];

        setFeaturedProducts(items);
      } catch (error) {
        console.error('Error fetching featured products:', error);
        setFeaturedProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  const benefits = [
    {
      icon: Shield,
      title: "Quality Assured",
      description: "All products are third-party tested for purity and potency"
    },
    {
      icon: Truck,
      title: "Fast Shipping",
      description: "Free shipping on orders over $50, delivered within 2-3 days"
    },
    {
      icon: Heart,
      title: "Health Focused",
      description: "Formulated by nutritionists for optimal wellness"
    },
    {
      icon: CheckCircle,
      title: "Satisfaction Guaranteed",
      description: "30-day money-back guarantee on all purchases"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden"
        style={{
          backgroundImage: `url(${heroBanner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-primary/30" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className={`text-5xl md:text-7xl font-clash-display font-bold mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Your Wellness,
            <span className="block" style={{ color: '#1dcefa71' }}>Our Priority</span>
          </h1>
          <p className={`text-xl md:text-2xl mb-8 text-white/90 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Premium supplements crafted for your healthiest life
          </p>
          <Link to="/products">
            <Button
              size="lg"
              className={`btn-wellness text-lg px-8 py-4 transition-all duration-1000 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              SHOP NOW
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-floating">
          <div className="w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
        </div>
        <div className="absolute bottom-32 right-16 animate-floating-delayed">
          <div className="w-20 h-20 bg-secondary/20 rounded-full blur-2xl" />
        </div>
        <div className="absolute top-1/2 left-1/4 animate-floating" style={{ animationDelay: '2s' }}>
          <div className="w-16 h-16 bg-tertiary/20 rounded-full blur-xl" />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-tertiary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-clash-display font-bold mb-6">Featured Products</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Discover our most popular wellness solutions, trusted by thousands
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground font-medium">Loading featured products...</p>
            </div>
          ) : featuredProducts.length > 0 ? (
            // Use shadcn carousel spacing pattern so slides are visible
            <div>
              <Carousel className="w-full" opts={{ align: "start", loop: true }}>
                <CarouselContent className="-ml-4">
                  {featuredProducts.map((product: any, index: number) => (
                    <CarouselItem
                      key={product.id ?? index}
                      className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                      style={{ animationDelay: `${index * 200}ms` }}
                    >
                      <div className="h-full animate-fade-in-up">
                        <ProductCard
                          product={product}
                          onClick={() => console.log('Navigate to product:', product.id)}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2 bg-white/80 hover:bg-white shadow-md" />
                <CarouselNext className="right-2 bg-white/80 hover:bg-white shadow-md" />
              </Carousel>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground font-medium">No featured products available at the moment.</p>
            </div>
          )}

          <div className="text-center mt-12 scroll-reveal">
            <Link to="/products">
              <Button variant="outline" size="lg" className="btn-wellness-outline">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Nutrition pHirst Section */}
      <section className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-clash-display font-bold mb-6">
              Why <span className="text-primary">Nutrition pHirst?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium">
              We're committed to providing the highest quality supplements with transparency,
              science-backed formulations, and exceptional customer service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Quality Assured", description: "All products are third-party tested for purity and potency" },
              { icon: Truck, title: "Fast Shipping", description: "Free shipping on orders over $50, delivered within 2-3 days" },
              { icon: Heart, title: "Health Focused", description: "Formulated by nutritionists for optimal wellness" },
              { icon: CheckCircle, title: "Satisfaction Guaranteed", description: "30-day money-back guarantee on all purchases" }
            ].map((benefit, index) => (
              <Card
                key={index}
                className="wellness-card text-center scroll-reveal group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-quaternary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300">
                    <benefit.icon className="h-8 w-8 text-quaternary" />
                  </div>
                  <h3 className="text-xl font-clash-display font-semibold mb-4">{benefit.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Products Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Product 1 */}
            <div className="scroll-reveal">
              <div className="relative group">
                <img
                  src={product1}
                  alt="Premium Multi-Vitamin"
                  className="w-full max-w-md mx-auto lg:mx-0 rounded-3xl shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-3xl"
                />
                <div className="absolute inset-0 bg-primary/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
            <div className="scroll-reveal">
              <h3 className="text-3xl md:text-4xl font-clash-display font-bold mb-6">
                Complete Daily <span className="text-primary">Nutrition</span>
              </h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed font-medium">
                Our Premium Multi-Vitamin Complex provides essential vitamins and minerals
                your body needs for optimal daily performance. Formulated with bioavailable
                nutrients for maximum absorption.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-quaternary rounded-full flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-medium">25+ Essential vitamins and minerals</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-quaternary rounded-full flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-medium">Third-party tested for purity</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-quaternary rounded-full flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-medium">Non-GMO and gluten-free</span>
                </li>
              </ul>
              <Button className="btn-wellness">
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Product 2 - Reversed Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-20">
            <div className="scroll-reveal lg:order-2">
              <div className="relative group">
                <img
                  src={product2}
                  alt="Whey Protein Powder"
                  className="w-full max-w-md mx-auto lg:mx-0 rounded-3xl shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-3xl"
                />
                <div className="absolute inset-0 bg-secondary/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
            <div className="scroll-reveal lg:order-1">
              <h3 className="text-3xl md:text-4xl font-clash-display font-bold mb-6">
                Premium <span className="text-secondary">Protein Power</span>
              </h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed font-medium">
                Fuel your fitness goals with our premium whey protein powder.
                Perfect for post-workout recovery and muscle building with
                delicious vanilla flavor.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-quaternary rounded-full flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-medium">25g complete protein per serving</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-quaternary rounded-full flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-medium">Fast-absorbing whey isolate</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-quaternary rounded-full flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-medium">No artificial fillers or additives</span>
                </li>
              </ul>
              <Button className="btn-wellness-secondary">
                Shop Protein
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-clash-display font-bold text-white mb-6">
              Ready to Transform Your Health?
            </h2>
            <p className="text-xl text-white/90 mb-8 font-medium">
              Join thousands of satisfied customers who've chosen Nutrition pHirst
              for their wellness journey. Start your transformation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-semibold">
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary font-semibold">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
