import { useState, useEffect } from "react";
import { Users, ShoppingBag, DollarSign, UserPlus, Package, TrendingUp } from "lucide-react";
import { adminAPI } from "@/lib/api";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const response = await adminAPI.getDashboardStats();
        setDashboardData(response.data);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="p-4 md:p-8 bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading dashboard data...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 md:p-8 bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg text-red-600">Error loading dashboard: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-start">
          <div className="flex items-center mb-2">
            <DollarSign className="text-blue-500 mr-2" />
            <span className="font-semibold text-gray-700">Total Sales</span>
          </div>
          <div className="text-2xl font-bold">${dashboardData?.sales?.totalSales?.toLocaleString() || '0'}</div>
          <div className="text-green-500 text-sm mt-1">
            {dashboardData?.sales?.totalOrders || 0} orders
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-start">
          <div className="flex items-center mb-2">
            <Users className="text-green-500 mr-2" />
            <span className="font-semibold text-gray-700">Total Users</span>
          </div>
          <div className="text-2xl font-bold">{dashboardData?.users?.totalUsers?.toLocaleString() || '0'}</div>
          <div className="text-green-500 text-sm mt-1">
            {dashboardData?.users?.newUsersWeek || 0} new this week
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-start">
          <div className="flex items-center mb-2">
            <Package className="text-purple-500 mr-2" />
            <span className="font-semibold text-gray-700">Products</span>
          </div>
          <div className="text-2xl font-bold">{dashboardData?.products?.totalProducts?.toLocaleString() || '0'}</div>
          <div className="text-orange-500 text-sm mt-1">
            {dashboardData?.products?.outOfStockProducts || 0} out of stock
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-start">
          <div className="flex items-center mb-2">
            <ShoppingBag className="text-orange-500 mr-2" />
            <span className="font-semibold text-gray-700">Orders</span>
          </div>
          <div className="text-2xl font-bold">{dashboardData?.sales?.totalOrders?.toLocaleString() || '0'}</div>
          <div className="text-blue-500 text-sm mt-1">
            {dashboardData?.sales?.pendingOrders || 0} pending
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="font-semibold mb-2">Recent Orders</div>
          <div className="text-sm text-gray-500 mb-4">
            Latest {dashboardData?.recentOrders?.length || 0} orders
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {dashboardData?.recentOrders?.length > 0 ? (
              dashboardData.recentOrders.map((order, index) => (
                <div key={index} className="flex justify-between items-center text-sm border-b pb-2">
                  <div>
                    <div className="font-medium">#{order.orderNumber}</div>
                    <div className="text-gray-500 text-xs">{order.customerName}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${order.totalAmount?.toFixed(2)}</div>
                    <div className={`text-xs px-2 py-1 rounded ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {order.status}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-gray-500 text-center py-4">No recent orders</div>
            )}
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow p-6">
          <div className="font-semibold mb-2">Top Products</div>
          <div className="text-sm text-gray-500 mb-4">
            Best selling products
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {dashboardData?.topProducts?.length > 0 ? (
              dashboardData.topProducts.slice(0, 5).map((product, index) => (
                <div key={index} className="flex justify-between items-center text-sm border-b pb-2">
                  <div>
                    <div className="font-medium">{product.name}</div>
                    <div className="text-gray-500 text-xs">Stock: {product.stockQuantity}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${product.price?.toFixed(2)}</div>
                    {product.salePrice && (
                      <div className="text-green-600 text-xs">Sale: ${product.salePrice.toFixed(2)}</div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-gray-500 text-center py-4">No products available</div>
            )}
          </div>
        </div>
      </div>
      {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="font-semibold mb-2">Projects</div>
          <div className="text-xs text-blue-500 mb-2">
            done this month{" "}
            <span className="text-blue-700 font-bold">+40%</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span>Soft UI Shopify Version</span>
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                $14,000
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span>Progress Track</span>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                $3,000
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span>Fix Platform Errors</span>
              <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded">
                $2,000
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span>Launch new Mobile App</span>
              <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded">
                $5,000
              </span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <div className="font-semibold mb-2">Orders History</div>
          <div className="text-xs text-green-500 mb-2">
            this month{" "}
            <span className="text-green-700 font-bold">+20%</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span>Redesign store</span>
              <span className="text-green-500">$2,400</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span>New order #245623</span>
              <span className="text-blue-500">$1,800</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span>Company server payments</span>
              <span className="text-purple-500">$1,200</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span>New card added for order #482521</span>
              <span className="text-orange-500">$900</span>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default Dashboard;
