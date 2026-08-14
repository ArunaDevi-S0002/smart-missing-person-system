/**
 * Sri Krishna Sweets - State Management & LocalStorage Sync
 */

const STORAGE_KEYS = {
  CART: 'sks_cart_v1',
  WISHLIST: 'sks_wishlist_v1',
  ORDERS: 'sks_orders_v1',
  ACTIVE_COUPON: 'sks_coupon_v1',
  PINCODE: 'sks_saved_pincode_v1'
};

class Store {
  constructor() {
    this.cart = this.load(STORAGE_KEYS.CART, []);
    this.wishlist = this.load(STORAGE_KEYS.WISHLIST, []);
    this.orders = this.load(STORAGE_KEYS.ORDERS, []);
    this.activeCoupon = this.load(STORAGE_KEYS.ACTIVE_COUPON, 'KRISHNA20'); // Default welcome promo applied
    this.savedPincode = this.load(STORAGE_KEYS.PINCODE, '641002');
    
    this.filters = {
      category: 'all',
      searchQuery: '',
      priceMax: 1500,
      sortBy: 'popular',
      dietary: 'all'
    };

    // 4 Slots for "Make Your Own Assorted Sweet Box"
    this.customBoxSlots = [null, null, null, null];

    this.listeners = [];
  }

  load(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      console.warn('LocalStorage load error:', e);
      return fallback;
    }
  }

  save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify(event, payload) {
    this.listeners.forEach(listener => listener(event, payload));
  }

  // --- Cart Actions ---
  addToCart(product, weight = '500g', quantity = 1) {
    const unitPrice = product.pricing[weight] || Object.values(product.pricing)[0];
    const cartItemId = `${product.id}-${weight}`;
    
    const existingIndex = this.cart.findIndex(item => item.cartItemId === cartItemId);
    
    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
    } else {
      this.cart.push({
        cartItemId,
        productId: product.id,
        name: product.name,
        category: product.category,
        weight: weight,
        unitPrice: unitPrice,
        quantity: quantity,
        image: product.image,
        isCustomBox: false
      });
    }

    this.save(STORAGE_KEYS.CART, this.cart);
    this.notify('CART_UPDATED', { cart: this.cart, addedProduct: product });
  }

  addCustomBoxToCart(boxItems, boxName = 'Custom Assorted 1kg Box', boxPrice = 899) {
    const cartItemId = `custom-box-${Date.now()}`;
    this.cart.push({
      cartItemId,
      productId: 'custom-box',
      name: boxName,
      category: 'giftboxes',
      weight: '1kg (Assorted 4x250g)',
      unitPrice: boxPrice,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop',
      isCustomBox: true,
      customItems: boxItems.map(item => item.name)
    });

    this.save(STORAGE_KEYS.CART, this.cart);
    this.notify('CART_UPDATED', { cart: this.cart });
  }

  updateCartQuantity(cartItemId, delta) {
    const itemIndex = this.cart.findIndex(item => item.cartItemId === cartItemId);
    if (itemIndex > -1) {
      const newQty = this.cart[itemIndex].quantity + delta;
      if (newQty <= 0) {
        this.cart.splice(itemIndex, 1);
      } else {
        this.cart[itemIndex].quantity = newQty;
      }
      this.save(STORAGE_KEYS.CART, this.cart);
      this.notify('CART_UPDATED', { cart: this.cart });
    }
  }

  removeFromCart(cartItemId) {
    this.cart = this.cart.filter(item => item.cartItemId !== cartItemId);
    this.save(STORAGE_KEYS.CART, this.cart);
    this.notify('CART_UPDATED', { cart: this.cart });
  }

  clearCart() {
    this.cart = [];
    this.save(STORAGE_KEYS.CART, this.cart);
    this.notify('CART_UPDATED', { cart: this.cart });
  }

  // --- Calculations ---
  getCartCalculations() {
    const subtotal = this.cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    const itemCount = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Free delivery threshold: ₹499
    let deliveryFee = subtotal >= 499 || subtotal === 0 ? 0 : 50;
    
    let discount = 0;
    let couponInfo = null;

    if (this.activeCoupon && PROMO_COUPONS[this.activeCoupon]) {
      const coupon = PROMO_COUPONS[this.activeCoupon];
      if (subtotal >= coupon.minOrder) {
        if (coupon.discountPercent) {
          discount = Math.round((subtotal * coupon.discountPercent) / 100);
          if (coupon.discountPercent === 20 && discount > 250) discount = 250; // Cap
        } else if (coupon.discountFlat) {
          discount = coupon.discountFlat;
        } else if (coupon.freeShipping) {
          deliveryFee = 0;
        }
        couponInfo = { code: this.activeCoupon, ...coupon, amountSaved: discount };
      }
    }

    const grandTotal = Math.max(0, subtotal - discount + deliveryFee);
    const amountNeededForFreeShipping = Math.max(0, 499 - subtotal);
    const freeShippingProgress = Math.min(100, Math.round((subtotal / 499) * 100));

    return {
      subtotal,
      itemCount,
      deliveryFee,
      discount,
      grandTotal,
      couponInfo,
      amountNeededForFreeShipping,
      freeShippingProgress
    };
  }

  applyCoupon(code) {
    const cleanCode = code.trim().toUpperCase();
    if (PROMO_COUPONS[cleanCode]) {
      this.activeCoupon = cleanCode;
      this.save(STORAGE_KEYS.ACTIVE_COUPON, cleanCode);
      this.notify('COUPON_APPLIED', { code: cleanCode, valid: true });
      return { success: true, message: `Coupon "${cleanCode}" applied successfully!` };
    } else {
      return { success: false, message: `Invalid coupon code. Try KRISHNA20 or SWEET10.` };
    }
  }

  removeCoupon() {
    this.activeCoupon = null;
    this.save(STORAGE_KEYS.ACTIVE_COUPON, null);
    this.notify('COUPON_REMOVED', {});
  }

  // --- Wishlist Actions ---
  toggleWishlist(productId) {
    const index = this.wishlist.indexOf(productId);
    let added = false;
    if (index > -1) {
      this.wishlist.splice(index, 1);
    } else {
      this.wishlist.push(productId);
      added = true;
    }
    this.save(STORAGE_KEYS.WISHLIST, this.wishlist);
    this.notify('WISHLIST_UPDATED', { wishlist: this.wishlist, productId, added });
    return added;
  }

  isInWishlist(productId) {
    return this.wishlist.includes(productId);
  }

  // --- Orders ---
  placeOrder(orderDetails) {
    const calculations = this.getCartCalculations();
    const orderId = `SKS-${Date.now().toString().slice(-6)}`;
    const newOrder = {
      orderId,
      date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      items: [...this.cart],
      calculations,
      customer: orderDetails.customer,
      shippingAddress: orderDetails.shippingAddress,
      deliverySlot: orderDetails.deliverySlot || 'Standard Delivery (24-48 Hours)',
      paymentMethod: orderDetails.paymentMethod || 'UPI',
      status: 'Order Confirmed',
      estimatedDelivery: new Date(Date.now() + 86400000 * 2).toLocaleDateString('en-IN', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      })
    };

    this.orders.unshift(newOrder);
    this.save(STORAGE_KEYS.ORDERS, this.orders);
    this.clearCart();
    this.notify('ORDER_PLACED', { order: newOrder });
    return newOrder;
  }

  // --- Custom Box Builder ---
  setCustomBoxSlot(slotIndex, product) {
    if (slotIndex >= 0 && slotIndex < 4) {
      this.customBoxSlots[slotIndex] = product;
      this.notify('CUSTOM_BOX_UPDATED', { slots: this.customBoxSlots });
    }
  }

  removeCustomBoxSlot(slotIndex) {
    if (slotIndex >= 0 && slotIndex < 4) {
      this.customBoxSlots[slotIndex] = null;
      this.notify('CUSTOM_BOX_UPDATED', { slots: this.customBoxSlots });
    }
  }

  resetCustomBox() {
    this.customBoxSlots = [null, null, null, null];
    this.notify('CUSTOM_BOX_UPDATED', { slots: this.customBoxSlots });
  }

  // --- Filtering & Searching Products ---
  getFilteredProducts() {
    let list = [...PRODUCTS];

    // Category
    if (this.filters.category && this.filters.category !== 'all') {
      list = list.filter(item => item.category === this.filters.category);
    }

    // Search Query
    if (this.filters.searchQuery.trim()) {
      const q = this.filters.searchQuery.toLowerCase().trim();
      list = list.filter(item => 
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.ingredients.some(ing => ing.toLowerCase().includes(q)) ||
        (item.dietary && item.dietary.some(d => d.toLowerCase().includes(q)))
      );
    }

    // Max Price (based on min available weight price)
    if (this.filters.priceMax) {
      list = list.filter(item => {
        const minPrice = Math.min(...Object.values(item.pricing));
        return minPrice <= this.filters.priceMax;
      });
    }

    // Dietary Filter
    if (this.filters.dietary && this.filters.dietary !== 'all') {
      list = list.filter(item => 
        item.dietary && item.dietary.some(d => d.toLowerCase().includes(this.filters.dietary.toLowerCase()))
      );
    }

    // Sorting
    if (this.filters.sortBy === 'price-low') {
      list.sort((a, b) => Math.min(...Object.values(a.pricing)) - Math.min(...Object.values(b.pricing)));
    } else if (this.filters.sortBy === 'price-high') {
      list.sort((a, b) => Math.max(...Object.values(b.pricing)) - Math.max(...Object.values(a.pricing)));
    } else if (this.filters.sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (this.filters.sortBy === 'popular') {
      list.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    return list;
  }
}

// Global Store Instance
window.appStore = new Store();
