# EVEREST SELECT - Premium E-Commerce Platform

A modern, Apple-style e-commerce platform built with React, Vite, Tailwind CSS, and integrated with Supabase, EmailJS, and eSewa payment system.

## 🚀 Features

### Storefront
- **Hero Section**: Engaging landing section with call-to-action
- **Product Grid**: Showcase products with category filtering
- **Shopping Cart**: Add, remove, and manage cart items
- **Responsive Design**: Works seamlessly on desktop and mobile

### Checkout
- **Customer Information**: Collect delivery details
- **Payment Methods**: Support for Cash on Delivery and eSewa
- **Email Notifications**: Automated order confirmation emails

### Admin Portal
- **Order Management**: View and manage all orders with status tracking
- **Bill Printing**: Professional invoice generation with jsPDF
- **Product Management**: Add, edit, and delete products
- **Inventory Control**: Real-time stock updates

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Email Service**: EmailJS
- **Payment Gateway**: eSewa
- **PDF Generation**: jsPDF, html2canvas
- **Icons**: Lucide React
- **Routing**: React Router DOM

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🔧 Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd WEBDEV
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Variables**

The following credentials are pre-configured:
- **Supabase URL**: https://jlbagibgdcmkrnlcvvpp.supabase.co
- **Supabase Key**: sb_publishable_2FyAosVDZUaY8dzOBr7SKQ_DLybJvJX
- **EmailJS Service**: service_6tjje6m
- **eSewa ID**: 9807724664

## 🚀 Running the Project

### Development Mode
```bash
npm run dev
```
Opens the app at `http://localhost:3000`

### Production Build
```bash
npm run build
npm run preview
```

## 📱 Usage Guide

### Customer Features
1. **Browse Products**: Explore products by category (Clothes, Electronics)
2. **Add to Cart**: Click the cart icon on any product
3. **Checkout**: Provide delivery details and choose payment method
4. **Payment Options**:
   - Cash on Delivery
   - eSewa (Merchant ID: 9807724664)

### Admin Features
1. **Access Admin Portal**: Navigate to `/admin-login`
2. **Login Credentials**:
   - Username: `admin`
   - Password: `Everest2024`

3. **Order Management**:
   - View all orders with customer details
   - Track order status
   - Print/download invoices

4. **Product Management**:
   - Add new products with details
   - Edit existing products
   - Delete products
   - Manage inventory

## 🗄️ Database Schema

### Products Table
```sql
- id (uuid)
- name (text)
- price (numeric)
- category (text: 'Clothes' | 'Electronics')
- description (text)
- image (text)
- stock (integer)
```

### Orders Table
```sql
- id (uuid)
- customer_name (text)
- customer_phone (text)
- customer_address (text)
- items (jsonb)
- total (numeric)
- payment_method (text: 'cash' | 'esewa')
- esewa_ref_id (text, optional)
- status (text: 'pending' | 'processing' | 'completed' | 'cancelled')
- created_at (timestamp)
```

## 📧 Email Configuration

EmailJS is configured to send:
- **Order Confirmations**: To customers
- **Order Notifications**: To admin (pankajroniyar5@gmail.com)

Template ID: `template_mp5h0er`

## 💳 Payment Integration

### eSewa Integration
- Merchant ID: 9807724664
- Supports online payment processing
- Automatic order confirmation on payment

## 🚢 Deployment to Vercel

1. **Vercel Configuration**: Already includes `vercel.json` with rewrites
2. **Build Command**: `npm run build` (Vite)
3. **Output Directory**: `dist`

```bash
npm install -g vercel
vercel
```

## 🐛 Troubleshooting

### TypeScript Errors
- Strict mode is disabled in `tsconfig.json` to avoid type errors
- Use `.jsx` files instead of `.tsx` if needed

### Routes Not Working
- `vercel.json` is configured with SPA rewrites
- All routes properly configured in `src/App.tsx`

### Email Not Sending
- Verify EmailJS public key is correct
- Check admin email in `utils/emailjs.ts`

## 📝 License

This project is proprietary and owned by EVEREST SELECT.

## 👥 Support

For issues or support, contact: pankajroniyar5@gmail.com
