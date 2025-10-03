import { useState, useEffect } from 'react';
import { productsAPI } from '@/lib/api';

const TestConnection = () => {
  const [apiResponse, setApiResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const testAPI = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await productsAPI.getAll();
      setApiResponse(response);
      console.log('API Response:', response);
    } catch (err) {
      setError(err.message);
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">API Test Connection</h1>
        
        <button 
          onClick={testAPI}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? 'Testing...' : 'Test Products API'}
        </button>

        {error && (
          <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            <strong>Error:</strong> {error}
          </div>
        )}

        {apiResponse && (
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-4">API Response:</h2>
            <div className="bg-gray-100 p-4 rounded overflow-auto">
              <pre className="text-sm">{JSON.stringify(apiResponse, null, 2)}</pre>
            </div>
            
            {apiResponse.data && (
              <div className="mt-4">
                <h3 className="text-lg font-semibold mb-2">Products Count: {apiResponse.data.products?.length || 0}</h3>
                {apiResponse.data.products && apiResponse.data.products.length > 0 && (
                  <div className="bg-green-100 p-4 rounded">
                    <p className="text-green-800">✅ Products found! First product:</p>
                    <pre className="text-sm mt-2">{JSON.stringify(apiResponse.data.products[0], null, 2)}</pre>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TestConnection; 