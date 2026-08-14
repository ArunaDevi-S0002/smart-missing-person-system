/**
 * Sri Krishna Sweets - Application Controller & Event Bindings
 */

const App = {
  init() {
    console.log('Initializing Sri Krishna Sweets application...');
    
    // Initial Renderings
    UI.renderCategories('categories-container', window.appStore.filters.category);
    UI.renderBestSellers('bestsellers-grid');
    this.refreshCatalog();
    UI.renderCustomBoxBuilder();
    UI.renderReviews('reviews-grid');
    UI.renderWhyChooseUs('why-choose-us-grid');
    UI.renderCartDrawer();

    // Setup Event Listeners
    this.bindEvents();
    this.startCountdownTimer();

    // Subscribe store updates
    window.appStore.subscribe((event, payload) => {
      if (event === 'CART_UPDATED' || event === 'COUPON_APPLIED' || event === 'COUPON_REMOVED') {
        UI.renderCartDrawer();
      } else if (event === 'WISHLIST_UPDATED') {
        this.refreshCatalog();
        UI.renderBestSellers('bestsellers-grid');
      } else if (event === 'CUSTOM_BOX_UPDATED') {
        UI.renderCustomBoxBuilder();
      }
    });
  },

  bindEvents() {
    // Category Click Delegation
    const catContainer = document.getElementById('categories-container');
    if (catContainer) {
      catContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.category-card');
        if (card) {
          const catId = card.dataset.categoryId;
          this.setCategoryFilter(catId);
        }
      });
    }

    // Catalog Search Input
    const searchInput = document.getElementById('catalog-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        window.appStore.filters.searchQuery = e.target.value;
        this.refreshCatalog();
      });
    }

    // Sort Selector
    const sortSelect = document.getElementById('catalog-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        window.appStore.filters.sortBy = e.target.value;
        this.refreshCatalog();
      });
    }

    // Price Slider
    const priceSlider = document.getElementById('catalog-price-slider');
    const priceValDisplay = document.getElementById('price-slider-val');
    if (priceSlider && priceValDisplay) {
      priceSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        window.appStore.filters.priceMax = val;
        priceValDisplay.textContent = `₹${val}`;
        this.refreshCatalog();
      });
    }

    // Dietary Filter Selector
    const dietarySelect = document.getElementById('catalog-dietary-select');
    if (dietarySelect) {
      dietarySelect.addEventListener('change', (e) => {
        window.appStore.filters.dietary = e.target.value;
        this.refreshCatalog();
      });
    }

    // Coupon Form
    const couponBtn = document.getElementById('apply-coupon-btn');
    const couponInput = document.getElementById('coupon-code-input');
    if (couponBtn && couponInput) {
      couponBtn.addEventListener('click', () => {
        const code = couponInput.value;
        if (!code) return;
        const res = window.appStore.applyCoupon(code);
        if (res.success) {
          UI.showToast(res.message, 'gold', '🎉');
          couponInput.value = '';
        } else {
          UI.showToast(res.message, 'warning', '⚠️');
        }
      });
    }

    // Checkout Form Submission
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleCheckoutSubmit(checkoutForm);
      });
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('main-nav-menu');
    if (mobileMenuBtn && navMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-open');
      });
    }

    // Close Mobile menu when link clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu) navMenu.classList.remove('mobile-open');
      });
    });

    // Close Modals on Backdrop Click
    const detailModal = document.getElementById('product-detail-modal');
    if (detailModal) {
      detailModal.addEventListener('click', (e) => {
        if (e.target === detailModal) UI.closeProductDetailModal();
      });
    }

    const drawerBackdrop = document.getElementById('drawer-backdrop');
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', () => {
        UI.closeCartDrawer();
      });
    }

    // ESC key closes modals
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        UI.closeProductDetailModal();
        UI.closeCartDrawer();
        UI.closeCheckoutModal();
        UI.closeOrderReceiptModal();
      }
    });
  },

  // Set Category Filter
  setCategoryFilter(categoryId) {
    window.appStore.filters.category = categoryId;
    UI.renderCategories('categories-container', categoryId);
    this.refreshCatalog();
    this.scrollToCatalog();
  },

  // Refresh Product Grid
  refreshCatalog() {
    const filtered = window.appStore.getFilteredProducts();
    UI.renderProductsCatalog(filtered, 'products-grid');

    const statsText = document.getElementById('catalog-stats-text');
    if (statsText) {
      statsText.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} Delicacies`;
    }
  },

  // Reset Filters
  resetAllFilters() {
    window.appStore.filters = {
      category: 'all',
      searchQuery: '',
      priceMax: 1500,
      sortBy: 'popular',
      dietary: 'all'
    };

    const searchInput = document.getElementById('catalog-search-input');
    if (searchInput) searchInput.value = '';

    const priceSlider = document.getElementById('catalog-price-slider');
    const priceValDisplay = document.getElementById('price-slider-val');
    if (priceSlider && priceValDisplay) {
      priceSlider.value = 1500;
      priceValDisplay.textContent = '₹1500';
    }

    const sortSelect = document.getElementById('catalog-sort-select');
    if (sortSelect) sortSelect.value = 'popular';

    const dietarySelect = document.getElementById('catalog-dietary-select');
    if (dietarySelect) dietarySelect.value = 'all';

    UI.renderCategories('categories-container', 'all');
    this.refreshCatalog();
    UI.showToast('All filters have been reset.', 'primary', '🔄');
  },

  // Add To Cart from Card
  handleAddToCart(productId, buttonEl) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    // Get selected weight from card
    const card = buttonEl.closest('.product-card');
    const activeWeightBtn = card ? card.querySelector('.weight-btn.active') : null;
    const selectedWeight = activeWeightBtn ? activeWeightBtn.dataset.weight : Object.keys(product.pricing)[0];

    window.appStore.addToCart(product, selectedWeight, 1);
    UI.showToast(`Added ${product.name} (${selectedWeight}) to cart!`, 'success', '🛒');

    // Subtle button feedback
    if (buttonEl) {
      const origText = buttonEl.innerHTML;
      buttonEl.innerHTML = '✓ Added';
      buttonEl.style.backgroundColor = 'var(--color-veg)';
      buttonEl.style.borderColor = 'var(--color-veg)';
      buttonEl.style.color = '#FFFFFF';
      setTimeout(() => {
        buttonEl.innerHTML = origText;
        buttonEl.style.backgroundColor = '';
        buttonEl.style.borderColor = '';
        buttonEl.style.color = '';
      }, 1200);
    }
  },

  // Instant Buy Now from Card
  handleBuyNow(productId, buttonEl) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const card = buttonEl.closest('.product-card');
    const activeWeightBtn = card ? card.querySelector('.weight-btn.active') : null;
    const selectedWeight = activeWeightBtn ? activeWeightBtn.dataset.weight : Object.keys(product.pricing)[0];

    window.appStore.addToCart(product, selectedWeight, 1);
    UI.openCheckoutModal();
  },

  // Add To Cart from Detail Modal
  handleDetailAddToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const activeWeightBtn = document.querySelector('#detail-weight-selector .weight-btn.active');
    const selectedWeight = activeWeightBtn ? activeWeightBtn.dataset.weight : Object.keys(product.pricing)[0];

    window.appStore.addToCart(product, selectedWeight, 1);
    UI.showToast(`Added ${product.name} (${selectedWeight}) to cart!`, 'success', '🛒');
    UI.closeProductDetailModal();
  },

  // Instant Buy from Detail Modal
  handleDetailBuyNow(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const activeWeightBtn = document.querySelector('#detail-weight-selector .weight-btn.active');
    const selectedWeight = activeWeightBtn ? activeWeightBtn.dataset.weight : Object.keys(product.pricing)[0];

    window.appStore.addToCart(product, selectedWeight, 1);
    UI.closeProductDetailModal();
    UI.openCheckoutModal();
  },

  // Wishlist Toggle
  handleWishlistToggle(productId) {
    const added = window.appStore.toggleWishlist(productId);
    const product = PRODUCTS.find(p => p.id === productId);
    const name = product ? product.name : 'Sweet';
    if (added) {
      UI.showToast(`Added ${name} to Wishlist!`, 'gold', '❤️');
    } else {
      UI.showToast(`Removed ${name} from Wishlist.`, 'primary', '🤍');
    }
  },

  // Cart Qty Modifiers
  handleCartQtyChange(cartItemId, delta) {
    window.appStore.updateCartQuantity(cartItemId, delta);
  },

  handleRemoveCartItem(cartItemId) {
    window.appStore.removeFromCart(cartItemId);
    UI.showToast('Item removed from cart.', 'primary', '🗑️');
  },

  // Pincode Checker
  handleCheckPincode() {
    const input = document.getElementById('detail-pincode-input');
    const msg = document.getElementById('pincode-result-msg');
    if (!input || !msg) return;

    const pin = input.value.trim();
    if (pin.length === 6 && /^\d+$/.test(pin)) {
      window.appStore.savedPincode = pin;
      window.appStore.save(STORAGE_KEYS.PINCODE, pin);
      msg.innerHTML = `✓ Delivery available to <strong>${pin}</strong>! Express delivery in 24-48 hrs.`;
      msg.style.color = 'var(--color-veg)';
    } else {
      msg.innerHTML = `✗ Please enter a valid 6-digit Indian Pincode.`;
      msg.style.color = 'var(--color-error)';
    }
  },

  // Custom Box Actions
  handleAddSweetToCustomBox(sweetId) {
    const sweet = PRODUCTS.find(p => p.id === sweetId);
    if (!sweet) return;

    // Find first empty slot
    const emptyIndex = window.appStore.customBoxSlots.findIndex(s => s === null);
    if (emptyIndex === -1) {
      UI.showToast('All 4 slots are full! Remove a sweet first to change your selection.', 'warning', '⚠️');
      return;
    }

    window.appStore.setCustomBoxSlot(emptyIndex, sweet);
    UI.showToast(`Added ${sweet.name} to Slot ${emptyIndex + 1}!`, 'gold', '🎁');
  },

  handleRemoveBoxSlot(slotIndex) {
    window.appStore.removeCustomBoxSlot(slotIndex);
  },

  handleAddCustomBoxToCart() {
    const filledSlots = window.appStore.customBoxSlots.filter(Boolean);
    if (filledSlots.length < 4) {
      UI.showToast('Please select all 4 sweets to complete your 1kg gift box!', 'warning', '⚠️');
      return;
    }

    window.appStore.addCustomBoxToCart(filledSlots, 'Custom Royal Assorted 1kg Box', 899);
    window.appStore.resetCustomBox();
    UI.showToast('Custom Assorted Gift Box added to your cart!', 'success', '🎁');
    UI.openCartDrawer();
  },

  // Checkout Handler
  handleCheckoutSubmit(form) {
    const formData = new FormData(form);
    
    const customer = {
      name: formData.get('customerName') || 'Valued Customer',
      mobile: formData.get('mobileNumber') || '+91 9876543210',
      email: formData.get('email') || 'customer@example.com'
    };

    const shippingAddress = {
      address: formData.get('deliveryAddress') || '12, Temple Street',
      city: formData.get('city') || 'Chennai',
      state: formData.get('state') || 'Tamil Nadu',
      pincode: formData.get('pincode') || '600017',
      landmark: formData.get('landmark') || ''
    };

    const deliverySlot = formData.get('deliverySpeed') || 'Standard Express (24-48 Hours)';
    const paymentMethod = formData.get('paymentMethod') || 'UPI / QR Code';

    const order = window.appStore.placeOrder({
      customer,
      shippingAddress,
      deliverySlot,
      paymentMethod
    });

    UI.openOrderReceiptModal(order);
  },

  // Countdown Timer for Festive Offers
  startCountdownTimer() {
    const daysEl = document.getElementById('timer-days');
    const hoursEl = document.getElementById('timer-hours');
    const minsEl = document.getElementById('timer-mins');
    const secsEl = document.getElementById('timer-secs');

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    // Target: 2 days, 14 hours from current session
    let targetTime = Date.now() + (2 * 86400000) + (14 * 3600000) + (35 * 60000);

    const updateTimer = () => {
      const remaining = targetTime - Date.now();
      if (remaining <= 0) {
        targetTime = Date.now() + (3 * 86400000); // Reset loop
        return;
      }

      const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
      const hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((remaining % (1000 * 60)) / 1000);

      daysEl.textContent = String(days).padStart(2, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minsEl.textContent = String(mins).padStart(2, '0');
      secsEl.textContent = String(secs).padStart(2, '0');
    };

    updateTimer();
    setInterval(updateTimer, 1000);
  },

  // Navigation helpers
  scrollToCatalog() {
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  scrollToCustomBox() {
    const el = document.getElementById('custom-box-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

// Start when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
