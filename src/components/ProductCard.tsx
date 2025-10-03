import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    salePrice?: number;
    rating: number;
    reviewCount: number;
    imageUrl?: string;
    badge?: string;
    slug: string;
  };
  onClick?: () => void;
}

const ProductCard = ({ product }: ProductCardProps) => {
  // Add fallback values for missing properties
  const { 
    id, 
    name = 'Product Name', 
    price = 0, 
    salePrice, 
    rating = 0, 
    reviewCount = 0, 
    imageUrl, 
    badge, 
    slug = 'product' 
  } = product;
  
  // Use a placeholder image if imageUrl is not available
  const imageSrc = imageUrl || '/placeholder.svg';
  
  // Add error handling for image loading
  const handleImageError = (e) => {
    console.log('Image failed to load:', imageUrl);
    // Create a simple fallback with product name
    const container = e.currentTarget.parentElement;
    if (container) {
      container.innerHTML = `
        <div class="w-full h-48 flex items-center justify-center bg-secondary/10">
          <div class="text-center">
            <div class="w-12 h-12 mx-auto mb-2 bg-secondary rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
              </svg>
            </div>
            <p class="text-sm font-medium text-gray-700">${name}</p>
          </div>
        </div>
      `;
    }
  };
  
  return (
    <Link to={`/products/${slug}`} className="block group">
      <div className="product-card bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-border/30">
        <div className="relative overflow-hidden">
          <img
            src={imageSrc}
            alt={name}
            className="w-full h-48 object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
            onError={handleImageError}
            onLoad={(e) => {
              // Hide the loading spinner and show the image smoothly
              const loadingSpinner = e.currentTarget.parentElement?.querySelector('.loading-spinner');
              if (loadingSpinner) {
                loadingSpinner.classList.add('opacity-0');
                setTimeout(() => {
                  if (loadingSpinner.parentElement) {
                    loadingSpinner.parentElement.removeChild(loadingSpinner);
                  }
                }, 300);
              }
              e.currentTarget.style.opacity = '1';
            }}
            style={{ opacity: 0, transition: 'opacity 0.5s ease-in-out' }}
          />
          {/* Loading placeholder - only shows while image is loading */}
          <div className="loading-spinner absolute inset-0 bg-secondary/5 flex items-center justify-center transition-opacity duration-300">
            <div className="w-6 h-6 border-2 border-secondary border-t-transparent rounded-full animate-spin"></div>
          </div>
          
          {badge && (
            <span className="absolute top-4 left-4 bg-accent text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
              {badge}
            </span>
          )}
          {salePrice && (
            <span className="absolute top-4 right-4 bg-quaternary text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
              SALE
            </span>
          )}
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {/* Product Name */}
            <h3 className="font-clash-display font-semibold text-gray-800 group-hover:text-primary transition-all duration-300 line-clamp-2 text-lg">
              {name}
            </h3>
            {/* Rating */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 transition-all duration-300 ${
                      i < Math.floor(rating)
                        ? 'fill-quaternary text-quaternary' // Light Green for ratings
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground font-medium">
                ({reviewCount} reviews)
              </span>
            </div>
            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-2xl font-bold text-primary"> {/* Primary Blue for price */}
                  ${salePrice ? salePrice.toFixed(2) : price.toFixed(2)}
                </span>
                {salePrice && (
                  <span className="text-sm text-muted-foreground line-through font-medium">
                    ${price.toFixed(2)}
                  </span>
                )}
              </div>
              <button
                className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-semibold hover:shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 transform group-hover:scale-105"
                onClick={e => e.preventDefault()}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;