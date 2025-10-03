import fetch from 'node-fetch';

async function testAPIDirect() {
  try {
    console.log('🧪 Testing API Directly...\n');

    // Test products endpoint
    console.log('1️⃣ Testing /api/products...');
    const response = await fetch('http://localhost:5000/api/products');
    console.log('Status:', response.status);
    
    if (response.ok) {
      const data = await response.json();
      console.log('Response:', JSON.stringify(data, null, 2));
    } else {
      console.log('Error response:', await response.text());
    }

    // Test featured products endpoint
    console.log('\n2️⃣ Testing /api/products/featured...');
    const featuredResponse = await fetch('http://localhost:5000/api/products/featured');
    console.log('Featured Status:', featuredResponse.status);
    
    if (featuredResponse.ok) {
      const featuredData = await featuredResponse.json();
      console.log('Featured Response:', JSON.stringify(featuredData, null, 2));
    } else {
      console.log('Featured Error response:', await featuredResponse.text());
    }

  } catch (error) {
    console.error('❌ Error:', error);
  }
}

testAPIDirect(); 