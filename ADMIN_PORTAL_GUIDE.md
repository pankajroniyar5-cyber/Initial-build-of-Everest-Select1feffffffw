# 🎯 HOW TO OPEN & USE ADMIN PORTAL

## **STEP 1: Start the Server**

Open PowerShell and run:
```bash
cd "C:\Users\pankaj roniyar\Downloads\WEBDEV"
npm run dev
```

You should see:
```
VITE v5.4.21  ready in 269 ms
Local:   http://localhost:5173/
```

---

## **STEP 2: Open Admin Portal in Browser**

### **Option A: Click the Link**
```
http://localhost:5173/admin
```

### **Option B: From Homepage**
1. Go to http://localhost:5173 (homepage)
2. Click "Admin" link in top navigation

---

## **STEP 3: Login with Credentials**

**Screen shows:**
- Admin Portal heading
- Username field
- Password field
- Sign In button
- Demo credentials displayed

**Enter:**
```
Username: admin
Password: Everest2024
```

**Click:** Sign In

---

## **STEP 4: Admin Dashboard Opens**

You'll see:
- Header: "EVEREST SELECT Admin"
- Top-right: "🌱 Seed 50 Demo Products" (green button)
- Top-right: Red "Logout" button
- Two tabs: "Orders" | "Products"

---

## **ADMIN PORTAL FEATURES**

### **🌱 Seed Products (First Thing!)**
1. Click green button: "Seed 50 Demo Products"
2. Confirm when asked
3. Wait 10 seconds
4. Success message: "✅ 50 demo products added successfully!"
5. Page reloads automatically

---

### **📦 Orders Tab (Default)**

Shows table with all orders:
- Order ID
- Customer Name
- Phone Number
- Total Amount (Rs.)
- Status
- Actions (Print/Download Bill)

**What you can do:**
- View all orders placed
- Click printer icon → Download PDF bill
- See order status (pending/processing/completed)

---

### **📱 Products Tab**

Has two sections:

#### **1. Add New Product**
Form fields:
- Product Name
- Price (in Rs.)
- Category (Clothes/Electronics)
- Stock quantity
- Description
- Image URL (optional)

Click "Add Product" button to add.

#### **2. Product Management**
Table showing all products:
- Name
- Category
- Price
- Stock
- Actions (Edit/Delete)

**What you can do:**
- Click pencil icon → Edit product details
- Click trash icon → Delete product
- Stock automatically reduces when orders placed

---

## **📋 COMPLETE WORKFLOW**

### **For Testing Shopping:**

**Step 1: Seed Products**
- Admin → Click "Seed 50 Demo Products"
- Wait for success message

**Step 2: Browse Products**
- Go to homepage
- See 50 products
- Filter by category if needed

**Step 3: Add to Cart**
- Click shopping cart icon on products
- Add multiple items

**Step 4: Checkout**
- Click cart icon (top-right)
- Fill customer info
- Choose payment method
- Click "Place Order"

**Step 5: View in Admin**
- Go back to Admin → Orders tab
- See your order
- Click printer icon to see bill

**Step 6: Check Emails**
- Go to https://dashboard.emailjs.com
- Should see 2 emails sent

---

## **🔑 REMEMBER**

| Thing | Value |
|-------|-------|
| Admin URL | http://localhost:5173/admin |
| Username | admin |
| Password | Everest2024 |
| Home URL | http://localhost:5173 |
| Checkout URL | http://localhost:5173/checkout |

---

## **✅ YOU SHOULD SEE**

### **Login Screen**
- [x] Admin Portal heading
- [x] Two input fields (username/password)
- [x] Sign In button
- [x] Demo credentials shown (helpful!)

### **After Login (Dashboard)**
- [x] Header with "EVEREST SELECT Admin"
- [x] Logout button (red)
- [x] Seed Products button (green)
- [x] Orders tab (showing table)
- [x] Products tab (showing list)

### **After Seeding Products**
- [x] Success message
- [x] Page reloads
- [x] Products appear on homepage

### **After First Order**
- [x] Order appears in Orders tab
- [x] Customer name visible
- [x] Total amount shown
- [x] Print button works
- [x] Download creates PDF

---

## **🆘 ISSUES?**

### **Can't see Admin button in header?**
- Make sure you're on homepage first
- Refresh page (F5)
- Manually go to: http://localhost:5173/admin

### **Login doesn't work?**
- Check spelling: "admin" (lowercase)
- Check password: "Everest2024" (capital E)
- Clear browser cache
- Try incognito window

### **No seed button after login?**
- Refresh page
- Check browser console (F12) for errors
- Try logout and login again

### **Seeding takes too long?**
- Don't close browser
- It may take 20-30 seconds
- Wait for success message

### **Products don't appear on homepage?**
- Refresh homepage (F5)
- Check Orders appear in admin
- Try seeding again

---

## **🎯 QUICK TEST (5 minutes)**

1. **Open Admin**
   - Type: http://localhost:5173/admin

2. **Login**
   - User: admin
   - Pass: Everest2024

3. **Seed Products**
   - Click green button
   - Wait 10 seconds

4. **View Products**
   - Go to http://localhost:5173
   - See 50 products

5. **Done!** ✅
   - Admin portal is working
   - Products are loading
   - Ready to test shopping

---

## **📚 RELATED GUIDES**

- **TESTING_GUIDE.md** - Complete testing walkthrough
- **QUICK_START.md** - Project overview
- **SETUP_GUIDE.md** - Technical details

---

**That's it! You now know how to use the admin portal.** 🎉
