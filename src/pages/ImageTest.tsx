import { useState } from 'react';

const ImageTest = () => {
  const [imageStatus, setImageStatus] = useState<Record<string, string>>({});

  const testImages = [
    {
      name: 'Vitamin C Serum',
      path: '/Images/VitaminC_Serum/61c15c4f0a074a8f9557c46d17a930dc~tplv-omjb5zjo8w-origin-jpeg.jpeg'
    },
    {
      name: 'NAD+ Supplement',
      path: '/Images/NAD+_Supplement/1671202ce21e441eabdcb9d79dde28e6~tplv-omjb5zjo8w-origin-jpeg.jpeg'
    },
    {
      name: 'Parasite Cleanser',
      path: '/Images/Parasite_Cleanser/e38d216d50474f979960ac4294763aae~tplv-omjb5zjo8w-origin-jpeg.jpeg'
    },
    {
      name: 'NAD Gummies',
      path: '/Images/NAD_Gummies/4d482c6164514e08b4c137071bf808ea~tplv-omjb5zjo8w-origin-jpeg.jpeg'
    },
    {
      name: 'NMNH Supplement',
      path: '/Images/NMNH/07cfa7e463ed4c50911f67f627f01a2c~tplv-omjb5zjo8w-origin-jpeg.jpeg'
    },
    {
      name: 'Hyaluronic Acid Supplement',
      path: '/Images/Hyaluronic_Acid/09d6c849510442aeae4e7fbfa063abf4~tplv-omjb5zjo8w-origin-jpeg.jpeg'
    },
         {
       name: 'EDTA Zeolite Supplement',
       path: '/Images/EDTA_Zeolite_Supplement/0df51b3f595344cfbb40224e3c064307~tplv-omjb5zjo8w-origin-jpeg.jpeg'
     }
  ];

  const handleImageLoad = (name: string) => {
    setImageStatus(prev => ({ ...prev, [name]: '✅ Loaded' }));
  };

  const handleImageError = (name: string) => {
    setImageStatus(prev => ({ ...prev, [name]: '❌ Failed' }));
  };

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Image Test</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testImages.map((image) => (
            <div key={image.name} className="bg-white rounded-lg shadow-md p-4 border">
              <h3 className="font-semibold mb-2">{image.name}</h3>
              <div className="relative">
                <img
                  src={image.path}
                  alt={image.name}
                  className="w-full h-32 object-cover rounded"
                  onLoad={() => handleImageLoad(image.name)}
                  onError={() => handleImageError(image.name)}
                />
                <div className="mt-2 text-sm">
                  <p className="text-gray-600">Path: {image.path}</p>
                  <p className={`font-medium ${
                    imageStatus[image.name] === '✅ Loaded' ? 'text-green-600' : 
                    imageStatus[image.name] === '❌ Failed' ? 'text-red-600' : 'text-gray-500'
                  }`}>
                    {imageStatus[image.name] || '⏳ Loading...'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-4 bg-gray-100 rounded">
          <h2 className="text-lg font-semibold mb-2">Summary:</h2>
          <p>Loaded: {Object.values(imageStatus).filter(status => status === '✅ Loaded').length} / {testImages.length}</p>
          <p>Failed: {Object.values(imageStatus).filter(status => status === '❌ Failed').length} / {testImages.length}</p>
        </div>
      </div>
    </div>
  );
};

export default ImageTest; 