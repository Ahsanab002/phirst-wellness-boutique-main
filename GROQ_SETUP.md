# Groq API Integration Setup

## Overview
The chatbot has been integrated with Groq API to provide intelligent responses about nutrition products.

## Setup Instructions

### 1. Get Groq API Key
1. Go to [Groq Console](https://console.groq.com/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the API key

### 2. Configure Environment Variables
Create a `.env` file in the root directory (frontend) with:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_GROQ_API_KEY=your_groq_api_key_here
```

Replace `your_groq_api_key_here` with your actual Groq API key.

### 3. Features
- **Intelligent Responses**: The chatbot now uses Groq's LLM to provide contextual responses
- **Product Knowledge**: Trained specifically on Nutrition pHirst's product catalog
- **Conversation Memory**: Maintains context throughout the conversation
- **Error Handling**: Graceful fallback if API is unavailable

### 4. Product Context
The chatbot is specifically trained on:
- EDTA Zeolite Supplement ($85.99) - Detoxification
- Hyaluronic Acid Supplement ($55.99) - Skin hydration
- NAD Gummies ($65.99) - Cellular energy
- NAD+ Supplement ($95.99) - Advanced cellular energy
- NMNH Supplement ($120.99) - Premium cellular health
- Parasite Cleanser ($75.99) - Natural parasite elimination
- Vitamin C Serum ($89.99) - Skin health and immunity

### 5. Usage
- Click the chat button in the bottom-right corner
- Ask questions about products, nutrition, or wellness
- Use quick questions for common inquiries
- The chatbot will provide personalized recommendations

### 6. Safety Features
- No medical claims
- Encourages consulting healthcare professionals
- Only discusses actual products
- Professional and helpful tone 