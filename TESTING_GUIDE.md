# 🚀 EVEREST SELECT - Complete Testing Guide

## **START HERE**

### Step 1: Install & Start
```bash
cd "C:\Users\pankaj roniyar\Downloads\WEBDEV"
npm install
npm run dev
```
Website opens at: **http://localhost:5173**

---

## **STEP-BY-STEP TESTING**

### **Phase 1: Add 50 Demo Products (5 min)**

1. **Go to Admin Portal**
   - Click: http://localhost:5173/admin
   - OR click "Admin" link in header

2. **Login**
   - Username: `admin`
   - Password: `Everest2024`
   - Click "Sign In"

3. **Add Demo Products**
   - You'll see Admin Dashboard
   - **Top right**: Green button "🌱 Seed 50 Demo Products"
   - Click it → Confirm → Wait 10 seconds
   - Success message: "✅ 50 demo products added successfully!"
   - Page reloads automatically

---

### **Phase 2: Test Shopping Experience (10 min)**

1. **View Products**
   - Go to homepage: http://localhost:5173
   - You'll see hero section and product grid
   - Products displayed: 50 items (25 Clothes + 25 Electronics)

2. **Filter by Category**
   - Click "Clothes" - shows 25 clothing items
   - Click "Electronics" - shows 25 electronics
   - Click "All" - shows all 50 products

3. **Add to Cart**
   - Click shopping cart icon on any product
   - Product added to cart
   - See cart count badge (top right)
   - Add 2-3 different products

4. **View Cart**
   - Click cart icon in header
   - Takes you to `/checkout` page
   - Shows "Order Summary" with all items:
     - Product name
     - Quantity controls (−/+)
     - Price per item
     - Total price
   - Option to "Clear Cart" or proceed to "Checkout"

---

### **Phase 3: Place an Order (10 min)**

1. **Fill Customer Info**
   - Name: `John Doe`
   - Phone: `9800123456`
   - Address: `Kathmandu, Nepal`

2. **Choose Payment Method**
   - **Option A: Cash on Delivery**
     - Select radio button
     - Click "Place Order"
     - See success: "Order Confirmed!"
     - Order ID displayed
     - Redirected to success page

   - **Option B: eSewa**
     - Select radio button
     - Shows eSewa info box
     - Merchant ID: **9807724664**
     - Click "Complete eSewa Payment"
     - Same success flow

3. **Confirmation Screen**
   - Shows "Order Confirmed!" message
   - Displays Order ID
   - Message: "We've sent a confirmation email with your order details."
   - "Continue Shopping" button (back to homepage)

---

### **Phase 4: Check Orders in Admin (5 min)**

1. **Go Back to Admin**
   - http://localhost:5173/admin
   - Already logged in (stays logged in)

2. **View Orders**
   - Click "Orders" tab (should be active)
   - **Table shows:**
     - Order ID (first 8 chars)
     - Customer Name
     - Phone Number
     - Total Amount (Rs.)
     - Status (pending/processing/completed)

3. **Actions on Order**
   - **Print Bill**: Click printer icon
     - Opens new window with PDF preview
     - Can print with Ctrl+P
   - **Download Bill**: Creates PDF file
     - File name: `Invoice-[OrderID].pdf`
     - Downloads to your Downloads folder

4. **Bill PDF Content**
   - Company name: EVEREST SELECT
   - Invoice number
   - Date
   - Bill To (customer name, phone, address)
   - Item details (name, qty, price, total)
   - Grand total
   - Payment method
   - Footer with thank you message

---

### **Phase 5: Manage Products in Admin (5 min)**

1. **Go to Products Tab**
   - Click "Products" tab in admin
   - Shows all 50 products in table

2. **Add New Product**
   - Fill form:
     - Product Name: `Premium Watch`
     - Price: `2999`
     - Category: `Electronics`
     - Stock: `20`
     - Description: `Beautiful premium watch`
     - Image URL: (leave blank or paste URL)
   - Click "Add Product"
   - Success: Product appears in list

3. **Edit Product**
   - Find product in list
   - Click pencil icon
   - Modal appears to edit
   - Change: Name/Price/Stock/Description
   - Click "Update Product"
   - Product updated in list

4. **Delete Product**
   - Click trash icon on any product
   - Confirm deletion
   - Product removed from list

---

### **Phase 6: Check Email Notifications**

**Note:** Emails sent through EmailJS (service_6tjje6m)

1. **Check Sent Emails**
   - Go to EmailJS Dashboard: https://dashboard.emailjs.com
   - Login (if you have account)
   - Service: `service_6tjje6m`
   - Check "Email Activity" tab
   - Should see 2 emails per order:
     - One to customer
     - One to admin: `pankajroniyar5@gmail.com`

2. **Email Content**
   - Should contain:
     - Order ID
     - Items purchased
     - Total amount
     - Payment method
     - Customer name

3. **If Emails Not Sending**
   - Check browser console (F12)
   - Look for EmailJS errors
   - May need to add recipient email to template
   - Verify template ID: `template_mp5h0er`

---

## **✅ Testing Checklist**

**Products & Catalog:**
- [ ] 50 products seeded successfully
- [ ] Products visible on homepage
- [ ] Filter by category works (Clothes/Electronics)
- [ ] Product cards show: name, image, price, stock
- [ ] Add to cart button works

**Shopping Cart:**
- [ ] Cart icon shows item count badge
- [ ] Can add multiple items
- [ ] Can increase/decrease quantity
- [ ] Can remove items
- [ ] Total price calculates correctly
- [ ] Clear cart button works

**Checkout:**
- [ ] Form validation (requires all fields)
- [ ] Both payment methods show
- [ ] Order created in database
- [ ] Success page displays order ID

**Admin Portal:**
- [ ] Login with admin/Everest2024 works
- [ ] Orders visible in table
- [ ] Bill printing works (PDF generated)
- [ ] Can add new products
- [ ] Can edit products
- [ ] Can delete products

**Email Notifications:**
- [ ] Emails sent to EmailJS
- [ ] Check dashboard.emailjs.com
- [ ] Contains order details

---

## **🔧 Troubleshooting**

### **Problem: Products not loading**
```
Solution: 
1. Refresh page
2. Check browser console (F12) for errors
3. Verify Supabase connection
4. Try seeding again
```

### **Problem: Can't login to admin**
```
Solution:
1. Username: admin (lowercase)
2. Password: Everest2024 (exact case)
3. Check for typos
4. Try clearing browser cache
```

### **Problem: Orders not appearing**
```
Solution:
1. Refresh page
2. Check you're logged in
3. Check Orders tab (not Products)
4. Check Supabase 'orders' table exists
```

### **Problem: Bill not generating**
```
Solution:
1. Try Download Bill instead of Print
2. Allow pop-ups for localhost
3. Check browser console for jsPDF errors
4. Reload page and try again
```

### **Problem: Emails not sending**
```
Solution:
1. Check EmailJS credentials in code
2. Verify service ID: service_6tjje6m
3. Verify template ID: template_mp5h0er
4. Check EmailJS dashboard for errors
5. Test with valid email addresses
```

---

## **📊 Expected Results**

### **After Seeding**
- Homepage shows 50 products
- 25 clothing items
- 25 electronics items
- Each with name, price, image, stock

### **After First Order**
- Admin Orders table shows 1 order
- Order ID, customer name, phone, total visible
- Bill can be printed/downloaded
- Email sent to EmailJS

### **Complete Test Flow**
1. ✅ Seed products (1 minute)
2. ✅ Browse & filter (2 minutes)
3. ✅ Add to cart (2 minutes)
4. ✅ Checkout (3 minutes)
5. ✅ View admin orders (2 minutes)
6. ✅ Print bill (1 minute)
7. ✅ Check email (1 minute)

**Total Time: ~12 minutes for complete test**

---

## **🎯 Key Features**

✅ Full e-commerce platform
✅ 50 demo products (ready to seed)
✅ Shopping cart with full functionality
✅ Multiple payment methods (Cash/eSewa)
✅ Admin portal with login
✅ Order management system
✅ Professional bill generation (PDF)
✅ Product CRUD operations
✅ Email notifications
✅ Responsive design
✅ Supabase integration
✅ Vercel-ready (npm run build works)

---

## **📞 Quick Links**

- **Homepage:** http://localhost:5173
- **Admin Login:** http://localhost:5173/admin
- **Admin Credentials:** admin / Everest2024
- **EmailJS Dashboard:** https://dashboard.emailjs.com
- **Supabase Console:** https://supabase.com/dashboard

---

## **🎉 You're All Set!**

Everything is configured and ready to test. Start with seeding the products and enjoy testing the e-commerce platform!

Questions? Check the browser console (F12) for detailed error messages.
