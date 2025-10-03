import { useState, useEffect } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import ProductCard from '@/components/ProductCard';
import { productsAPI } from '@/lib/api';

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 150]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products and categories on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        console.log('Fetching products and categories...');
        
        const [productsData, categoriesData] = await Promise.all([
          productsAPI.getAll(),
          productsAPI.getCategories()
        ]);
        
        console.log('Products API response:', productsData);
        console.log('Categories API response:', categoriesData);
        
        const productsArray = productsData.data?.products || productsData.data || [];
        const categoriesArray = categoriesData.data || [];
        
        console.log('Setting products:', productsArray);
        console.log('Setting categories:', categoriesArray);
        
        // Always use fallback data for testing - comment this out later
        console.log('Using fallback data for testing');
        
        // Preload images for better performance
        const imageUrls = [
          '/Images/VitaminC_Serum/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD+_Supplement/1671202ce21e441eabdcb9d79dde28e6~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Parasite_Cleanser/e38d216d50474f979960ac4294763aae~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NAD_Gummies/4d482c6164514e08b4c137071bf808ea~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/NMNH/07cfa7e463ed4c50911f67f627f01a2c~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/Hyaluronic_Acid/09d6c849510442aeae4e7fbfa063abf4~tplv-omjb5zjo8w-origin-jpeg.jpeg',
          '/Images/EDTA_Zeolite_Supplement/0df51b3f595344cfbb40224e3c064307~tplv-omjb5zjo8w-origin-jpeg.jpeg'
        ];
        
        // Preload images
        imageUrls.forEach(url => {
          const img = new Image();
          img.src = url;
        });
        
        const fallbackProducts = [
          {
            id: '1',
            name: 'Vitamin C Serum',
            slug: 'vitamin-c-serum',
            price: 89.99,
            salePrice: 74.99,
            rating: 4.5,
            reviewCount: 128,
            imageUrl: '/Images/VitaminC_Serum/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg',
            badge: 'Best Seller',
            category: { slug: 'skincare' }
          },
          {
            id: '2',
            name: 'NAD+ Supplement',
            slug: 'nad-supplement',
            price: 95.99,
            salePrice: 79.99,
            rating: 4.8,
            reviewCount: 95,
            imageUrl: '/Images/NAD+_Supplement/1671202ce21e441eabdcb9d79dde28e6~tplv-omjb5zjo8w-origin-jpeg.jpeg',
            badge: 'Premium',
            category: { slug: 'supplements' }
          },
          {
            id: '3',
            name: 'Parasite Cleanser',
            slug: 'parasite-cleanser',
            price: 75.99,
            salePrice: 64.99,
            rating: 4.3,
            reviewCount: 67,
            imageUrl: '/Images/Parasite_Cleanser/e38d216d50474f979960ac4294763aae~tplv-omjb5zjo8w-origin-jpeg.jpeg',
            badge: 'New',
            category: { slug: 'wellness' }
          },
          {
            id: '4',
            name: 'NAD Gummies',
            slug: 'nad-gummies',
            price: 65.99,
            salePrice: 54.99,
            rating: 4.6,
            reviewCount: 89,
            imageUrl: '/Images/NAD_Gummies/4d482c6164514e08b4c137071bf808ea~tplv-omjb5zjo8w-origin-jpeg.jpeg',
            badge: 'Popular',
            category: { slug: 'supplements' }
          },
          {
            id: '5',
            name: 'NMNH Supplement',
            slug: 'nmnh-supplement',
            price: 120.99,
            salePrice: 99.99,
            rating: 4.9,
            reviewCount: 156,
            imageUrl: '/Images/NMNH/07cfa7e463ed4c50911f67f627f01a2c~tplv-omjb5zjo8w-origin-jpeg.jpeg',
            badge: 'Premium',
            category: { slug: 'supplements' }
          },
          {
            id: '6',
            name: 'Hyaluronic Acid Supplement',
            slug: 'hyaluronic-acid-supplement',
            price: 55.99,
            salePrice: 47.99,
            rating: 4.4,
            reviewCount: 73,
            imageUrl: '/Images/Hyaluronic_Acid/09d6c849510442aeae4e7fbfa063abf4~tplv-omjb5zjo8w-origin-jpeg.jpeg',
            badge: 'Trending',
            category: { slug: 'skincare' }
          },
          {
            id: '7',
            name: 'EDTA Zeolite Supplement',
            slug: 'edta-zeolite-supplement',
            price: 85.99,
            salePrice: 72.99,
            rating: 4.7,
            reviewCount: 112,
            imageUrl: '/Images/EDTA_Zeolite_Supplement/0df51b3f595344cfbb40224e3c064307~tplv-omjb5zjo8w-origin-jpeg.jpeg',
            badge: 'Detox',
            category: { slug: 'wellness' }
          }
        ];
        setProducts(fallbackProducts);
        
        // Original code (commented out for testing):
        // if (productsArray.length === 0) {
        //   console.log('No products from API, using fallback data');
        //   setProducts(fallbackProducts);
        // } else {
        //   setProducts(productsArray);
        // }
        
        setCategories(categoriesArray);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Removed intersection observer to fix visibility issues

  // Conditional UI: only AFTER all hooks
  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-lg">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-20 bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-lg text-red-600 mb-4">Error loading products: {error}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </div>
      </div>
    );
  }

  console.log('Current products state:', products);
  console.log('Search term:', searchTerm);
  console.log('Selected category:', selectedCategory);
  console.log('Price range:', priceRange);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category?.slug === selectedCategory;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    
    // Debug individual product filtering
    if (products.length <= 3) { // Only debug for small product sets
      console.log('Filtering product:', product.name, {
        matchesSearch,
        matchesCategory,
        matchesPrice,
        searchTerm,
        selectedCategory,
        priceRange,
        productCategory: product.category?.slug
      });
    }
    
    return matchesSearch && matchesCategory && matchesPrice;
  });
  
  console.log('Filtered products:', filteredProducts);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'popular':
      default:
        return (b.review_count || 0) - (a.review_count || 0);
    }
  });

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Hero Section */}
      <section className="bg-primary/10 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-spa-botanica font-bold mb-4">
              Our <span className="primary-text">Products</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our complete range of premium supplements and wellness products
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className={`lg:w-64 space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <Card className="wellness-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Filters</h3>
                
                {/* Search */}
                <div className="space-y-2 mb-6">
                  <label className="text-sm font-medium">Search Products</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Categories */}
                <div className="space-y-2 mb-6">
                  <label className="text-sm font-medium">Category</label>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === 'all'
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      }`}
                    >
                      All Products
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.slug)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === category.slug
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-muted'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-4">
                  <label className="text-sm font-medium">Price Range</label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={150}
                    step={5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filter Toggle & Sort */}
            <div className="flex justify-between items-center mb-6">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
              </Button>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-border rounded-lg px-3 py-2 bg-background"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-6">
              <p className="text-muted-foreground">
                Showing {sortedProducts.length} of {products.length} products
              </p>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedProducts.length > 0 ? (
                sortedProducts.map((product, index) => (
                <div
                    key={product.id || index}
                    className="opacity-100 transform-none transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ProductCard product={product} />
                </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">
                      {products.length === 0 ? 'No Products Available' : 'No Products Match Your Filters'}
                    </h3>
                    
                    {products.length === 0 ? (
                      <p className="text-gray-600 mb-6">
                        We're currently setting up our product catalog. Please check back soon!
                      </p>
                    ) : (
                      <>
                        <p className="text-gray-600 mb-6">
                          Try adjusting your search criteria or clearing the filters.
                </p>
                <Button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                            setPriceRange([0, 150]);
                  }}
                          className="bg-orange-500 hover:bg-orange-600 text-white"
                >
                          Clear All Filters
                </Button>
                      </>
                    )}
                    
                    {/* Debug Information */}
                    <div className="mt-8 text-left border-t pt-6">
                      <details className="group">
                        <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-gray-900">
                          Debug Information (Click to expand)
                        </summary>
                        <div className="mt-4 bg-gray-50 p-4 rounded text-sm">
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                              <p><strong>Total Products:</strong> {products.length}</p>
                              <p><strong>Filtered Products:</strong> {filteredProducts.length}</p>
                              <p><strong>Sorted Products:</strong> {sortedProducts.length}</p>
                            </div>
                            <div>
                              <p><strong>Search Term:</strong> "{searchTerm}"</p>
                              <p><strong>Selected Category:</strong> {selectedCategory}</p>
                              <p><strong>Price Range:</strong> ${priceRange[0]} - ${priceRange[1]}</p>
                            </div>
                          </div>
                          
                          {products.length > 0 && (
                            <div>
                              <p className="font-medium mb-2">First Product Sample:</p>
                              <pre className="bg-white p-3 rounded border text-xs overflow-auto max-h-40">
                                {JSON.stringify(products[0], null, 2)}
                              </pre>
                            </div>
                          )}
                        </div>
                      </details>
                    </div>
                  </div>
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
