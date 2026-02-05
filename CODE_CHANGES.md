# Code Changes - Email & Order Status Implementation

## File 1: `src/pages/Checkout.tsx`

### Change 1: Add Email to Form State
```typescript
// BEFORE:
const [formData, setFormData] = useState({
  name: '',
  phone: '',
  address: ''
});

// AFTER:
const [formData, setFormData] = useState({
  name: '',
  email: '',           // ✅ NEW
  phone: '',
  address: ''
});
```

### Change 2: Add Email Validation in handleSubmitOrder
```typescript
// BEFORE:
if (!formData.name || !formData.phone || !formData.address) {
  setError('Please fill in all fields');
  return;
}

// AFTER:
if (!formData.name || !formData.email || !formData.phone || !formData.address) {
  setError('Please fill in all fields');
  return;
}

// Basic email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(formData.email)) {
  setError('Please enter a valid email address');
  return;
}
```

### Change 3: Add Email to Order Creation
```typescript
// BEFORE:
const newOrder = {
  customer_name: formData.name,
  customer_phone: formData.phone,
  address: formData.address,
  items: items,
  payment_method: paymentMethod,
  status: 'pending',
  created_at: new Date().toISOString()
};

// AFTER:
const newOrder = {
  customer_name: formData.name,
  customer_email: formData.email,    // ✅ NEW
  customer_phone: formData.phone,
  address: formData.address,
  items: items,
  payment_method: paymentMethod,
  status: 'pending',
  created_at: new Date().toISOString()
};
```

### Change 4: Email Input Field in Form (already present)
```jsx
<div>
  <label className="block text-sm font-medium text-slate-700 mb-2">
    Email Address *
  </label>
  <input
    type="email"
    name="email"
    value={formData.email}
    onChange={handleInputChange}
    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-slate-500"
    placeholder="john@example.com"
  />
</div>
```

---

## File 2: `src/pages/Admin.tsx`

### Change 1: Import Status Update Function
```typescript
// BEFORE:
import { getOrders, getProducts, addProduct, updateProduct, deleteProduct } from '../utils/supabase';
import { LogOut, Plus, Trash2, Edit2, Printer } from 'lucide-react';

// AFTER:
import { getOrders, getProducts, addProduct, updateProduct, deleteProduct, updateOrderStatus } from '../utils/supabase';
import { LogOut, Plus, Trash2, Edit2, Printer, CheckCircle, Clock, Zap } from 'lucide-react';
```

### Change 2: Add Status Update State
```typescript
// BEFORE:
const [editingProduct, setEditingProduct] = useState<Product | null>(null);
const [productError, setProductError] = useState<string | null>(null);
const [productSuccess, setProductSuccess] = useState<string | null>(null);

// AFTER:
const [editingProduct, setEditingProduct] = useState<Product | null>(null);
const [productError, setProductError] = useState<string | null>(null);
const [productSuccess, setProductSuccess] = useState<string | null>(null);

// Order status update state
const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
const [statusUpdateError, setStatusUpdateError] = useState<string | null>(null);
```

### Change 3: Add Status Update Handler
```typescript
const handleUpdateOrderStatus = async (orderId: string, newStatus: 'pending' | 'processing' | 'completed' | 'cancelled') => {
  setStatusUpdateError(null);
  setUpdatingOrderId(orderId);
  
  try {
    console.log(`Updating order ${orderId} status to ${newStatus}`);
    const updated = await updateOrderStatus(orderId, newStatus);
    
    if (updated) {
      // Update local state
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
      console.log('✅ Order status updated successfully');
    } else {
      setStatusUpdateError('Failed to update order status');
    }
  } catch (error: any) {
    console.error('❌ Error updating order status:', error);
    setStatusUpdateError(error.message || 'Failed to update order status');
  } finally {
    setUpdatingOrderId(null);
  }
};
```

### Change 4: Update Orders Table Header
```jsx
// BEFORE:
<tr>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Order ID</th>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Customer</th>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Phone</th>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Total</th>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Status</th>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Actions</th>
</tr>

// AFTER:
<tr>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Order ID</th>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Customer</th>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Email</th>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Phone</th>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Total</th>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Status</th>
  <th className="px-6 py-3 text-left font-semibold text-slate-900">Actions</th>
</tr>
```

### Change 5: Add Email Column and Status Dropdown
```jsx
{orders.map(order => (
  <tr key={order.id} className="hover:bg-slate-50">
    <td className="px-6 py-4 font-mono text-xs">{order.id.substring(0, 8)}</td>
    <td className="px-6 py-4">{order.customer_name}</td>
    
    {/* NEW: Email Column */}
    <td className="px-6 py-4 text-blue-600 text-xs">{order.customer_email || 'N/A'}</td>
    
    <td className="px-6 py-4">{order.customer_phone}</td>
    <td className="px-6 py-4 font-semibold">
      Rs. {
        order.items?.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0) || 
        order.amount || 
        order.total || 
        0
      }
    </td>
    
    {/* UPDATED: Status with Dropdown */}
    <td className="px-6 py-4">
      <div className="flex flex-col gap-2">
        <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${
          order.status === 'completed' ? 'bg-green-100 text-green-700' :
          order.status === 'processing' ? 'bg-blue-100 text-blue-700' :
          order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>
          {order.status}
        </span>
        {updatingOrderId !== order.id && (
          <select
            onChange={(e) => {
              if (e.target.value) {
                handleUpdateOrderStatus(order.id, e.target.value as any);
              }
            }}
            className="text-xs px-2 py-1 border border-slate-300 rounded bg-white hover:bg-slate-50 cursor-pointer"
            defaultValue=""
          >
            <option value="">Update status...</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        )}
        {updatingOrderId === order.id && (
          <span className="text-xs text-slate-600">Updating...</span>
        )}
      </div>
    </td>
    
    <td className="px-6 py-4 flex gap-2">
      <button
        onClick={() => downloadBill(order)}
        className="text-blue-600 hover:text-blue-700 p-1"
        title="Download Bill"
      >
        <Printer size={18} />
      </button>
    </td>
  </tr>
))}
```

---

## File 3: `src/utils/supabase.ts`

### Change 1: Fix updateOrder Function
```typescript
// BEFORE:
export async function updateOrder(id: string, updates: any) {
  try {
    console.log('✏️ Updating product:', id, updates);
    const { data, error } = await supabase
      .from('products')  // ❌ WRONG TABLE
      .update(updates)
      .eq('id', id)
      .select();
    
    if (error) {
      console.error('❌ Error updating product:', error);
      throw error;
    }
    console.log('✅ Product updated:', data);
    return data?.[0] || null;
  } catch (err) {
    console.error('❌ Exception updating product:', err);
    throw err;
  }
}

// AFTER:
export async function updateOrder(id: string, updates: any) {
  try {
    console.log('✏️ Updating order:', id, updates);
    const { data, error } = await supabase
      .from('orders')  // ✅ CORRECT TABLE
      .update(updates)
      .eq('id', id)
      .select();
    
    if (error) {
      console.error('❌ Error updating order:', error);
      throw error;
    }
    console.log('✅ Order updated:', data);
    return data?.[0] || null;
  } catch (err) {
    console.error('❌ Exception updating order:', err);
    throw err;
  }
}
```

### Change 2: Add New Status Update Function
```typescript
// ADD THIS NEW FUNCTION:
export async function updateOrderStatus(id: string, status: 'pending' | 'processing' | 'completed' | 'cancelled') {
  try {
    console.log('🔄 Updating order status:', id, `→ ${status}`);
    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', id)
      .select();
    
    if (error) {
      console.error('❌ Error updating order status:', error);
      throw error;
    }
    console.log('✅ Order status updated:', data);
    return data?.[0] || null;
  } catch (err) {
    console.error('❌ Exception updating order status:', err);
    throw err;
  }
}
```

---

## File 4: `src/utils/emailjs.ts`

### Change 1: Enhance Email Formatting
```typescript
// BEFORE:
export async function sendOrderEmail(
  customerName: string,
  orderDetails: {
    orderId: string;
    items: any[];
    amount: number;
    paymentMethod: string;
    address: string;
    phone: string;
  }
) {
  try {
    console.log('📧 Sending order email to customer:', customerName);
    const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      to_email: 'pankajroniyar5@gmail.com',
      customer_name: customerName,
      order_id: orderDetails.orderId,
      order_items: orderDetails.items.map(item => `${item.name} (Rs. ${item.price}) x${item.quantity}`).join('\n'),
      total: orderDetails.amount,
      payment_method: orderDetails.paymentMethod,
      address: orderDetails.address,
      phone: orderDetails.phone,
      admin_email: 'pankajroniyar5@gmail.com'
    });

// AFTER:
export async function sendOrderEmail(
  customerName: string,
  orderDetails: {
    orderId: string;
    items: any[];
    amount: number;
    paymentMethod: string;
    address: string;
    phone: string;
  }
) {
  try {
    console.log('📧 Sending order email to customer:', customerName);
    
    // Format items nicely ✅ NEW
    const itemsList = orderDetails.items
      .map(item => `• ${item.name}\n  Qty: ${item.quantity} × Rs. ${item.price} = Rs. ${item.price * item.quantity}`)
      .join('\n\n');
    
    const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      to_email: 'pankajroniyar5@gmail.com',
      customer_name: customerName,
      order_id: orderDetails.orderId,
      order_items: itemsList,  // ✅ Professional format
      total: orderDetails.amount,
      payment_method: orderDetails.paymentMethod.toUpperCase(),  // ✅ Uppercase
      address: orderDetails.address || 'Not provided',  // ✅ Fallback
      phone: orderDetails.phone,
      admin_email: 'pankajroniyar5@gmail.com'
    });
```

### Change 2: Enhance Admin Notification
```typescript
// BEFORE:
export async function sendAdminNotification(orderData: any) {
  try {
    console.log('📧 Sending admin notification with order data:', orderData);
    const totalAmount = orderData.amount || orderData.total || 0;
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      to_email: 'pankajroniyar5@gmail.com',
      customer_name: orderData.customer_name,
      order_id: orderData.id,
      customer_phone: orderData.customer_phone,
      customer_address: orderData.address || orderData.customer_address || 'N/A',
      order_items: JSON.stringify(orderData.items),  // ❌ Raw JSON
      total: totalAmount,
      payment_method: orderData.payment_method,
      admin_email: 'pankajroniyar5@gmail.com'
    });

// AFTER:
export async function sendAdminNotification(orderData: any) {
  try {
    console.log('📧 Sending admin notification with order data:', orderData);
    
    // Format items nicely for admin ✅ NEW
    const itemsList = orderData.items
      .map((item: any) => `• ${item.name}\n  Qty: ${item.quantity} × Rs. ${item.price} = Rs. ${item.price * item.quantity}`)
      .join('\n\n');
    
    const totalAmount = orderData.items?.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0) || 0;
    
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      to_email: 'pankajroniyar5@gmail.com',
      customer_name: orderData.customer_name,
      order_id: orderData.id,
      customer_phone: orderData.customer_phone,
      customer_address: orderData.address || orderData.customer_address || 'Not provided',
      order_items: itemsList,  // ✅ Professional format
      total: totalAmount,
      payment_method: orderData.payment_method.toUpperCase(),  // ✅ Uppercase
      admin_email: 'pankajroniyar5@gmail.com'
    });
```

---

## File 5: `src/types/index.ts`

### Change 1: Add Email Field to Order Interface
```typescript
// BEFORE:
export interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  address: string;
  items: CartItem[];
  payment_method: 'cash' | 'esewa';
  esewa_ref_id?: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  created_at: string;
  amount?: number;
  total?: number;
  customer_address?: string;
}

// AFTER:
export interface Order {
  id: string;
  customer_name: string;
  customer_email?: string;  // ✅ NEW
  customer_phone: string;
  address: string;
  items: CartItem[];
  payment_method: 'cash' | 'esewa';
  esewa_ref_id?: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  created_at: string;
  amount?: number;
  total?: number;
  customer_address?: string;
}
```

---

## Summary of Changes

| File | Changes | Impact |
|------|---------|--------|
| `Checkout.tsx` | +Email field form, validation, order creation | Collects customer email |
| `Admin.tsx` | +Status update handler, dropdown menu, email column | Admin can update order status |
| `supabase.ts` | +updateOrderStatus function, fixed updateOrder | Database operations for status |
| `emailjs.ts` | +Email formatting enhancement | Professional email format |
| `types/index.ts` | +customer_email field | Type safety |

---

## Lines of Code Changed

- **Total Lines Added:** ~150
- **Total Lines Modified:** ~20
- **Files Modified:** 5
- **New Functions:** 1 (updateOrderStatus)
- **New Components:** 0 (only state and logic)

All changes maintain code quality, error handling, and consistency with existing patterns.
