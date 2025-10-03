import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Sparkles, Star, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';



const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [showToast, setShowToast] = useState(false);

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

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      content: "1-800-WELLNESS",
      subContent: "(1-800-935-5637)",
      bgColor: "bg-green-100",
      iconColor: "bg-green-600",
      borderColor: "border-green-200"
    },
    {
      icon: Mail,
      title: "Email",
      content: "support@nutritionphirst.com",
      subContent: "We respond within 24 hours",
      bgColor: "bg-pink-100",
      iconColor: "bg-pink-600",
      borderColor: "border-pink-200"
    },
    {
      icon: MapPin,
      title: "Address",
      content: "123 Health Street",
      subContent: "Wellness City, WC 12345",
      bgColor: "bg-teal-100",
      iconColor: "bg-teal-600",
      borderColor: "border-teal-200"
    },
    // {
    //   icon: Clock,
    //   title: "Business Hours",
    //   content: "Mon - Fri: 9AM - 6PM",
    //   subContent: "Sat - Sun: 10AM - 4PM EST",
    //   bgColor: "bg-purple-100",
    //   iconColor: "bg-purple-600",
    //   borderColor: "border-purple-200"
    // }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <style>{`
        .primary-text { 
          color: hsl(103, 25%, 42%);
        }
        
        .font-spa-botanica {
          font-family: 'Georgia', 'Times New Roman', serif;
          letter-spacing: -0.02em;
        }
        
        .wellness-card {
          background: white;
          border: 2px solid hsl(103, 25%, 90%);
          border-radius: 20px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }
        
        .wellness-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(103, 67, 107, 0.15);
          border-color: hsl(340, 70%, 58%);
        }
        
        .btn-wellness {
          background: hsl(103, 25%, 42%);
          color: white;
          border: none;
          padding: 16px 32px;
          border-radius: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          cursor: pointer;
        }
        
        .btn-wellness:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(103, 67, 107, 0.3);
          background: hsl(103, 25%, 32%);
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
        
        .form-input {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid hsl(103, 25%, 85%);
          border-radius: 12px;
          font-size: 16px;
          transition: all 0.3s ease;
          background: white;
        }
        
        .form-input:focus {
          outline: none;
          border-color: hsl(340, 70%, 58%);
          box-shadow: 0 0 0 3px rgba(236, 64, 122, 0.1);
          transform: translateY(-1px);
        }
        
        .form-textarea {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid hsl(103, 25%, 85%);
          border-radius: 12px;
          font-size: 16px;
          transition: all 0.3s ease;
          background: white;
          resize: vertical;
          min-height: 120px;
        }
        
        .form-textarea:focus {
          outline: none;
          border-color: hsl(340, 70%, 58%);
          box-shadow: 0 0 0 3px rgba(236, 64, 122, 0.1);
          transform: translateY(-1px);
        }
        
        .contact-card {
          background: white;
          border-radius: 20px;
          padding: 24px;
          transition: all 0.4s ease;
          border: 2px solid transparent;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }
        
        .contact-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
        }
        
        .contact-card-green:hover {
          border-color: hsl(103, 25%, 42%);
          background: hsl(103, 25%, 98%);
        }
        
        .contact-card-pink:hover {
          border-color: hsl(340, 70%, 58%);
          background: hsl(340, 70%, 98%);
        }
        
        .contact-card-teal:hover {
          border-color: hsl(198, 39%, 48%);
          background: hsl(198, 39%, 98%);
        }
        
        .contact-card-purple:hover {
          border-color: hsl(260, 30%, 50%);
          background: hsl(260, 30%, 98%);
        }
        
        .hero-section {
          background: hsl(103, 25%, 96%);
          position: relative;
          overflow: hidden;
        }
        
        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 20% 20%, hsl(340, 70%, 90%) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, hsl(198, 39%, 90%) 0%, transparent 50%);
          opacity: 0.3;
          animation: float 20s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.05) rotate(2deg); }
        }
        
        .faq-card {
          background: white;
          border: 2px solid hsl(103, 25%, 92%);
          border-radius: 16px;
          padding: 24px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          box-shadow: 0 2px 15px rgba(0, 0, 0, 0.05);
        }
        
        .faq-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          border-color: hsl(340, 70%, 58%);
        }
        
        .toast {
          position: fixed;
          top: 20px;
          right: 20px;
          background: hsl(103, 25%, 42%);
          color: white;
          padding: 16px 24px;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          transform: translateX(400px);
          transition: transform 0.4s ease;
          z-index: 1000;
        }
        
        .toast.show {
          transform: translateX(0);
        }
        
        .accent-badge {
          background: hsl(340, 70%, 58%);
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
        }
        
        .section-accent {
          background: hsl(198, 39%, 96%);
          border-left: 4px solid hsl(198, 39%, 48%);
          padding: 24px;
          border-radius: 12px;
        }
        
        .colorful-icon-green {
          background: hsl(103, 25%, 42%);
          color: white;
          padding: 12px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .colorful-icon-pink {
          background: hsl(340, 70%, 58%);
          color: white;
          padding: 12px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .colorful-icon-teal {
          background: hsl(198, 39%, 48%);
          color: white;
          padding: 12px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      {/* Toast Notification */}
      {showToast && (
        <div className={`toast ${showToast ? 'show' : ''}`}>
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5" />
            <div>
              <div className="font-semibold">Message Sent!</div>
              <div className="text-sm opacity-90">We'll get back to you within 24 hours.</div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      {/* <section className="hero-section py-20 relative">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border-2 border-pink-200">
                <Sparkles className="w-5 h-5 text-pink-600" />
                <span className="font-semibold text-teal-700">We're Here to Help</span>
                <Star className="w-5 h-5 text-green-600" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-spa-botanica font-bold mb-4 scroll-reveal">
              Contact <span className="primary-text">Us</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto scroll-reveal leading-relaxed">
              Have questions about our products or need wellness guidance? 
              We're here to help you on your health journey.
            </p>
          </div>
        </div>
      </section> */}

      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="scroll-reveal">
            <div className="wellness-card">
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="colorful-icon-pink">
                    <Send className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-spa-botanica font-bold primary-text">Send us a Message</h2>
                </div>
                <div className="section-accent mb-8">
                  <p className="text-gray-700 leading-relaxed">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="block text-sm font-semibold mb-2 text-gray-700">
                        Full Name *
                      </div>
                      <input
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your full name"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <div className="block text-sm font-semibold mb-2 text-gray-700">
                        Email Address *
                      </div>
                      <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        className="form-input"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="block text-sm font-semibold mb-2 text-gray-700">
                      Subject *
                    </div>
                    <input
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="What can we help you with?"
                      className="form-input"
                    />
                  </div>
                  
                  <div>
                    <div className="block text-sm font-semibold mb-2 text-gray-700">
                      Message *
                    </div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us more about your inquiry..."
                      rows={6}
                      className="form-textarea"
                    />
                  </div>
                  
                  <button onClick={handleSubmit} className="btn-wellness group">
                    <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6 scroll-reveal">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="colorful-icon-teal">
                  <Zap className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-spa-botanica font-bold">
                  Get in <span className="primary-text">Touch</span>
                </h2>
              </div>
              <div className="bg-green-50 border-l-4 border-green-600 rounded-r-2xl p-6">
                <p className="text-lg text-gray-700 leading-relaxed">
                  Our team of wellness experts is ready to assist you with any questions 
                  about our products, your health journey, or anything else you need.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  className={`contact-card ${
                    index === 0 ? 'contact-card-green' :
                    index === 1 ? 'contact-card-pink' :
                    index === 2 ? 'contact-card-teal' :
                    'contact-card-purple'
                  } ${info.borderColor}`}
                >
                  <div 
                    className={`absolute top-0 left-0 right-0 h-1 ${
                      index === 0 ? 'bg-green-600' :
                      index === 1 ? 'bg-pink-600' :
                      index === 2 ? 'bg-teal-600' :
                      'bg-purple-600'
                    }`}
                  ></div>
                  <div className="flex items-start space-x-4 relative z-10">
                    <div className="flex-shrink-0">
                      <div className={`w-12 h-12 rounded-xl ${info.iconColor} flex items-center justify-center shadow-lg`}>
                        <info.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1 text-lg">
                        {info.title}
                      </h3>
                      <p className="text-gray-700 font-medium">{info.content}</p>
                      <p className="text-sm text-gray-500">{info.subContent}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="wellness-card overflow-hidden">
              <div className="h-64 bg-teal-50 flex items-center justify-center relative border-2 border-teal-100">
                <div className="text-center relative z-10">
                  <div className="w-16 h-16 rounded-full bg-teal-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <MapPin className="h-8 w-8 text-white" />
                  </div>
                  <p className="text-lg font-semibold text-teal-700">Visit Our Location</p>
                  <p className="text-gray-600">Interactive map coming soon</p>
                </div>
                <div className="absolute top-4 right-4 w-8 h-8 bg-pink-200 rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 bg-green-200 rounded-full"></div>
                <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-purple-200 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 scroll-reveal">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-pink-600 flex items-center justify-center shadow-lg animate-pulse">
                <Star className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-spa-botanica font-bold mb-4">
              Frequently Asked <span className="primary-text">Questions</span>
            </h2>
            <div className="accent-badge">
              Quick answers to common questions
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="faq-card bg-green-50 border-green-200">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">?</span>
                </div>
                <h3 className="font-bold text-lg text-green-700">How long does shipping take?</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-9">
                Standard shipping takes 2-3 business days. Free shipping on orders over $50.
              </p>
            </div>

            <div className="faq-card bg-pink-50 border-pink-200">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-6 h-6 bg-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">?</span>
                </div>
                <h3 className="font-bold text-lg text-pink-700">What's your return policy?</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-9">
                We offer a 30-day money-back guarantee on all products. No questions asked.
              </p>
            </div>

            <div className="faq-card bg-teal-50 border-teal-200">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-6 h-6 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">?</span>
                </div>
                <h3 className="font-bold text-lg text-teal-700">Are your products third-party tested?</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-9">
                Yes, all our products undergo rigorous third-party testing for purity and potency.
              </p>
            </div>

            <div className="faq-card bg-purple-50 border-purple-200">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">?</span>
                </div>
                <h3 className="font-bold text-lg text-purple-700">Do you offer bulk discounts?</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-9">
                Yes, we offer volume discounts for orders of 3 or more of the same product.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;