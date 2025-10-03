import { useEffect } from 'react';
import { Heart, Award, Users, Globe, Shield, Leaf, Sparkles, Zap, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import aboutBg from '@/assets/aboutbg.png';

const About = () => {
  useEffect(() => {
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

  const values = [
    {
      icon: Heart,
      title: "Health First",
      description: "Every product is designed with your health and wellbeing as our top priority"
    },
    {
      icon: Award,
      title: "Quality Excellence",
      description: "We maintain the highest standards in sourcing, manufacturing, and testing"
    },
    {
      icon: Shield,
      title: "Science-Backed",
      description: "All formulations are based on clinical research and scientific evidence"
    },
    {
      icon: Leaf,
      title: "Natural & Pure",
      description: "We prioritize natural ingredients and avoid unnecessary additives"
    },
    {
      icon: Users,
      title: "Customer Focused",
      description: "Your satisfaction and health journey success drives everything we do"
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Committed to sustainable practices and making wellness accessible worldwide"
    }
  ];

  const stats = [
    { number: "50,000+", label: "Happy Customers" },
    { number: "100+", label: "Premium Products" },
    { number: "15+", label: "Years Experience" },
    { number: "99.5%", label: "Satisfaction Rate" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <style>{`
        .primary-text { 
          background: white;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .font-spa-botanica {
          font-family: 'Georgia', 'Times New Roman', serif;
          letter-spacing: -0.02em;
        }
        
        .wellness-card {
          background: white;
          border: 1px solid hsl(103, 25%, 90%);
          border-radius: 16px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }
        
        .wellness-card:before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: white;
          transform: scaleX(0);
          transition: transform 0.4s ease;
        }
        
        .wellness-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(103, 67, 107, 0.15);
          border-color: hsl(103, 25%, 42%);
        }
        
        .wellness-card:hover:before {
          transform: scaleX(1);
        }
        
        .btn-wellness {
          background: linear-gradient(135deg, hsl(103, 25%, 42%) 0%, hsl(103, 25%, 55%) 100%);
          color: white;
          border: none;
          padding: 16px 32px;
          border-radius: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .btn-wellness:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(103, 67, 107, 0.3);
          background: linear-gradient(135deg, hsl(103, 25%, 32%) 0%, hsl(103, 25%, 42%) 100%);
        }
        
        .scroll-reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .scroll-reveal.revealed {
          opacity: 1;
          transform: translateY(0);
        }
        
        .floating-elements {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
        }
        
        .floating-elements::before,
        .floating-elements::after {
          content: '';
          position: absolute;
          background: linear-gradient(135deg, hsl(340, 70%, 58%), hsl(198, 39%, 48%));
          border-radius: 50%;
          animation: float 20s ease-in-out infinite;
        }
        
        .floating-elements::before {
          width: 300px;
          height: 300px;
          top: -150px;
          right: -150px;
          opacity: 0.1;
          animation-delay: -10s;
        }
        
        .floating-elements::after {
          width: 200px;
          height: 200px;
          bottom: -100px;
          left: -100px;
          opacity: 0.08;
          animation-delay: -5s;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(180deg); }
        }
        
        .gradient-text {
          background: linear-gradient(135deg, hsl(103, 25%, 42%), hsl(340, 70%, 58%), hsl(198, 39%, 48%));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .stats-card {
          background: linear-gradient(135deg, white 0%, hsl(103, 25%, 98%) 100%);
          border: 2px solid hsl(103, 25%, 90%);
          border-radius: 20px;
          padding: 2rem;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }
        
        .stats-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, hsl(340, 70%, 58%) 0%, hsl(198, 39%, 48%) 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        
        .stats-card:hover::before {
          opacity: 0.05;
        }
        
        .stats-card:hover {
          transform: translateY(-5px) scale(1.02);
          border-color: hsl(340, 70%, 58%);
          box-shadow: 0 15px 35px rgba(236, 64, 122, 0.2);
        }
        
        .story-timeline {
          position: relative;
          padding-left: 2rem;
        }
        
        .story-timeline::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 4px;
          background: linear-gradient(to bottom, hsl(103, 25%, 42%), hsl(340, 70%, 58%), hsl(198, 39%, 48%));
          border-radius: 2px;
        }
        
        .story-card {
          position: relative;
          margin-bottom: 2rem;
        }
        
        .story-card::before {
          content: '';
          position: absolute;
          left: -2.75rem;
          top: 2rem;
          width: 20px;
          height: 20px;
          background: hsl(340, 70%, 58%);
          border-radius: 50%;
          border: 4px solid white;
          box-shadow: 0 0 0 2px hsl(340, 70%, 58%);
        }
        
        /* HERO: image-only (no gradient), with soft overlay for readability */
        .hero-gradient {
          background: var(--about-bg) center/cover no-repeat;
          position: relative;
          overflow: hidden;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.35); /* adjust 0.25–0.45 to taste */
        }
        
        .cta-gradient {
          background: linear-gradient(135deg, 
            hsl(103, 25%, 42%) 0%, 
            hsl(103, 25%, 32%) 50%, 
            hsl(103, 25%, 42%) 100%);
          position: relative;
          overflow: hidden;
        }
        
        .cta-gradient::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, transparent 30%, hsl(340, 70%, 58%) 50%, transparent 70%);
          opacity: 0.1;
          animation: shine 3s ease-in-out infinite;
        }
        
        @keyframes shine {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
        
        .value-card-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .value-card-hover:hover .value-icon {
          transform: scale(1.2) rotate(10deg);
          color: hsl(340, 70%, 58%);
        }
        
        .value-icon {
          transition: all 0.4s ease;
          color: hsl(103, 25%, 42%);
        }
        
        .text-shimmer {
          background: linear-gradient(45deg, 
            hsl(103, 25%, 42%) 30%, 
            hsl(340, 70%, 58%) 50%, 
            hsl(103, 25%, 42%) 70%);
          background-size: 200% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s ease-in-out infinite;
        }
        
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>

      {/* Hero Section */}
      <section
        className="hero-gradient py-36 md:py-44 relative"
        style={{ '--about-bg': `url(${aboutBg})` } as React.CSSProperties}
      >
        <div className="hero-overlay" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-6 py-2 shadow-lg">
                <Sparkles className="w-5 h-5 text-yellow-500" />
                <span className="font-semibold text-gray-800">Premium Wellness Brand</span>
                <Star className="w-5 h-5 text-yellow-500" />
              </div>
            </div>

            <h1 className="text-white text-4xl md:text-6xl font-spa-botanica font-bold mb-6 scroll-reveal">
              About <span className="underline decoration-white/50 underline-offset-8">Nutrition pHirst</span>
            </h1>

            <p className="text-white/90 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-10 scroll-reveal">
              At Nutrition pHirst LLC, our mission is to empower you to take control of your health through
              high-quality, scientifically-formulated supplements supporting your body from the inside out for a
              healthier, more vibrant life.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center scroll-reveal">
              <Link to="/products">
                <Button className="btn-wellness px-8 py-4">Shop Our Products</Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-green-700 px-8 py-4 rounded-xl font-semibold transition-all duration-300">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="scroll-reveal">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-spa-botanica font-bold">
                  Our Journey<span className="primary-text">Mission</span>
                </h2>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-pink-50 rounded-3xl p-8">
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  At Nutrition pHirst, we believe that everyone deserves access to premium, 
                  science-backed nutrition. Our mission is to empower individuals on their 
                  wellness journey by providing the highest quality supplements, expert 
                  guidance, and unwavering support.
                </p>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  We're not just a supplement company – we're your partners in health, 
                  committed to transparency, quality, and your long-term wellbeing.
                </p>
                <Link to="/contact">
                  <Button className="btn-wellness group">
                    <span>Get in Touch</span>
                    <Heart className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="scroll-reveal">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="stats-card text-center relative z-10">
                    <div className="text-4xl font-bold gradient-text mb-2">
                      {stat.number}
                    </div>
                    <p className="text-gray-600 font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-pink-50/30 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 scroll-reveal">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-teal-400 to-teal-500 flex items-center justify-center shadow-lg">
                <Award className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-4xl font-spa-botanica font-bold mb-4 mx-w-2xl mx-auto">
              Principles <span className="primary-text">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              These core principles guide everything we do, from product development 
              to customer service, ensuring we stay true to our commitment to your health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="wellness-card text-center group value-card-hover scroll-reveal bg-white/80 backdrop-blur-sm"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="p-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-100 to-pink-100 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 value-icon" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 scroll-reveal">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-400 to-pink-500 flex items-center justify-center shadow-lg">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
              </div>
              <h2 className="text-4xl font-spa-botanica font-bold mb-4">
                Our <span className="primary-text">Story</span>
              </h2>
            </div>
            
            <div className="story-timeline scroll-reveal">
              <Card className="wellness-card story-card bg-gradient-to-br from-white to-green-50/50">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold mb-4 gradient-text">The Beginning</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Founded in 2009 by a team of nutritionists and wellness experts, 
                    Nutrition pHirst began with a simple observation: the supplement 
                    industry was filled with products that prioritized profit over purity. 
                    We set out to change that.
                  </p>
                </CardContent>
              </Card>

              <Card className="wellness-card story-card bg-gradient-to-br from-white to-teal-50/50">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold mb-4 gradient-text">Our Growth</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Over the years, we've grown from a small team with big dreams to 
                    a trusted brand serving customers worldwide. Our commitment to 
                    quality has never wavered – every product undergoes rigorous testing 
                    and meets our exceptionally high standards.
                  </p>
                </CardContent>
              </Card>

              <Card className="wellness-card story-card bg-gradient-to-br from-white to-pink-50/50">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold mb-4 gradient-text">Today & Tomorrow</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Today, we're proud to be at the forefront of nutritional science, 
                    continuously innovating and improving our formulations. Looking ahead, 
                    we remain committed to our founding principles while embracing new 
                    technologies and research to serve you better.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-36 cta-gradient text-white relative">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto scroll-reveal">
            <div className="flex justify-center mb-6">
              <div className="flex items-center gap-3">
                <Star className="w-8 h-8 text-yellow-400" />
                <Users className="w-8 h-8 text-white" />
                <Star className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
            <h2 className="text-4xl font-spa-botanica font-bold text-white mb-6">
              Join Our Wellness Community
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Become part of a community that puts your health first. 
              Discover the difference that quality and care can make in your wellness journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                className="bg-white text-green-700 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
              >
                <Leaf className="w-5 h-5 mr-2" />
                Shop Our Products
              </button>
              <button 
                className="border-2 border-white text-white hover:bg-white hover:text-green-700 px-8 py-4 rounded-xl font-semibold transition-all duration-300 bg-transparent flex items-center justify-center"
              >
                <Heart className="w-5 h-5 mr-2" />
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
