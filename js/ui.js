/**
 * Sri Krishna Sweets - UI Rendering & Component Generation
 */

const UI = {
  // Render Toast Notification
  showToast(message, type = 'primary', icon = '✨') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div class="toast-icon">${icon}</div>
      <div class="toast-message">
        <strong>${type === 'success' ? 'Success' : type === 'gold' ? 'Special Offer' : 'Sri Krishna Sweets'}</strong>
        <span>${message}</span>
      </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s forwards';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  // Render Category Navigation Cards
  renderCategories(containerId, activeCategoryId = 'all') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = CATEGORIES.map(cat => {
      const count = cat.id === 'all' 
        ? PRODUCTS.length 
        : PRODUCTS.filter(p => p.category === cat.id).length;

      const isActive = cat.id === activeCategoryId ? 'active' : '';
      return `
        <div class="category-card ${isActive}" data-category-id="${cat.id}">
          <div class="category-icon-wrap">${cat.icon}</div>
          <h4 class="category-name">${cat.name}</h4>
          <span class="category-count">${count} Varieties</span>
        </div>
      `;
    }).join('');
  },

  // Generate HTML for a single Product Card
  createProductCardHTML(product) {
    const defaultWeight = Object.keys(product.pricing)[0];
    const defaultPrice = product.pricing[defaultWeight];
    const isWishlisted = window.appStore.isInWishlist(product.id);

    const weightsHTML = Object.entries(product.pricing).map(([wt, price], index) => `
      <button type="button" 
        class="weight-btn ${index === 0 ? 'active' : ''}" 
        data-weight="${wt}" 
        data-price="${price}">
        ${wt}
      </button>
    `).join('');

    return `
      <div class="product-card" data-product-id="${product.id}">
        <div class="badge-tag ${product.tag.includes('Luxury') || product.tag.includes('Signature') ? 'badge-gold-tag' : ''}">
          ${product.tag || 'Fresh Treat'}
        </div>
        
        <div class="product-image-wrap" onclick="UI.openProductDetailModal('${product.id}')">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <button type="button" 
            class="wishlist-btn ${isWishlisted ? 'active' : ''}" 
            title="Add to Wishlist"
            onclick="event.stopPropagation(); App.handleWishlistToggle('${product.id}')">
            ${isWishlisted ? '❤️' : '🤍'}
          </button>
          <div class="quick-view-overlay-btn">Quick View</div>
        </div>

        <div class="product-info">
          <div class="product-header-meta">
            <span class="badge-pure-veg">
              <span class="veg-icon"></span> 100% Veg
            </span>
            <span class="rating-badge">★ ${product.rating} (${product.reviewsCount})</span>
          </div>

          <h3 class="product-title" onclick="UI.openProductDetailModal('${product.id}')">${product.name}</h3>
          <p class="product-desc-short">${product.shortDesc}</p>

          <div class="weight-selector-wrap" onclick="event.stopPropagation();">
            ${weightsHTML}
          </div>

          <div class="product-card-footer">
            <div class="product-price-wrap">
              <span class="price-label">Price</span>
              <span class="product-price-val" data-price-display>₹${defaultPrice}</span>
            </div>
            
            <div class="card-action-btns">
              <button type="button" 
                class="btn btn-outline btn-sm" 
                title="Add to Cart"
                onclick="App.handleAddToCart('${product.id}', this)">
                🛒 Add
              </button>
              <button type="button" 
                class="btn btn-primary btn-sm" 
                onclick="App.handleBuyNow('${product.id}', this)">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // Render Product Catalog Grid
  renderProductsCatalog(products, containerId = 'products-grid') {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (products.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🍬</div>
          <h3 style="font-size: 1.4rem; color: var(--color-primary-dark); margin-bottom: 0.5rem;">No sweets found</h3>
          <p style="color: var(--color-text-muted); margin-bottom: 1.5rem;">Try adjusting your filters, price range, or search keywords.</p>
          <button class="btn btn-primary" onclick="App.resetAllFilters()">Reset All Filters</button>
        </div>
      `;
      return;
    }

    container.innerHTML = products.map(p => this.createProductCardHTML(p)).join('');
    this.attachWeightSwitcherEvents(container);
  },

  // Attach Weight Switcher click event to cards
  attachWeightSwitcherEvents(container) {
    container.querySelectorAll('.product-card').forEach(card => {
      const weightBtns = card.querySelectorAll('.weight-btn');
      const priceDisplay = card.querySelector('[data-price-display]');

      weightBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          weightBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const price = btn.dataset.price;
          if (priceDisplay) {
            priceDisplay.textContent = `₹${price}`;
          }
        });
      });
    });
  },

  // Render Best Sellers Grid
  renderBestSellers(containerId = 'bestsellers-grid') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const bestsellers = PRODUCTS.filter(p => p.isBestseller).slice(0, 4);
    container.innerHTML = bestsellers.map(p => this.createProductCardHTML(p)).join('');
    this.attachWeightSwitcherEvents(container);
  },

  // Render Cart Drawer
  renderCartDrawer() {
    const cartItemsContainer = document.getElementById('cart-items-list');
    const badgeCounters = document.querySelectorAll('.cart-badge-count');
    const calculations = window.appStore.getCartCalculations();

    // Update Badges
    badgeCounters.forEach(b => {
      b.textContent = calculations.itemCount;
      b.style.display = calculations.itemCount > 0 ? 'flex' : 'none';
    });

    // Update Free Shipping Progress Bar
    const progressFill = document.getElementById('free-shipping-fill');
    const progressText = document.getElementById('free-shipping-text');
    if (progressFill && progressText) {
      progressFill.style.width = `${calculations.freeShippingProgress}%`;
      if (calculations.amountNeededForFreeShipping > 0) {
        progressText.innerHTML = `🚚 Add <strong>₹${calculations.amountNeededForFreeShipping}</strong> more for <strong>FREE Delivery!</strong>`;
      } else {
        progressText.innerHTML = `🎉 <strong>Congratulations! You have unlocked FREE Express Delivery!</strong>`;
      }
    }

    // Render Items
    if (!cartItemsContainer) return;

    if (window.appStore.cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem; color: var(--color-text-muted);">
          <div style="font-size: 3.5rem; margin-bottom: 1rem;">🛒</div>
          <h4 style="font-size: 1.2rem; color: var(--color-primary-dark); margin-bottom: 0.5rem;">Your Cart is Empty</h4>
          <p style="font-size: 0.9rem; margin-bottom: 1.5rem;">Add some mouth-watering traditional sweets to get started!</p>
          <button class="btn btn-primary btn-sm" onclick="UI.closeCartDrawer(); App.scrollToCatalog();">Explore Delicacies</button>
        </div>
      `;
    } else {
      cartItemsContainer.innerHTML = window.appStore.cart.map(item => `
        <div class="cart-item-card" data-cart-id="${item.cartItemId}">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
          <div class="cart-item-info">
            <strong>${item.name}</strong>
            <span class="cart-item-weight">${item.weight}</span>
            ${item.isCustomBox && item.customItems ? `
              <div style="font-size: 0.75rem; color: var(--color-gold-dark); margin-bottom: 0.35rem;">
                ${item.customItems.join(', ')}
              </div>
            ` : ''}
            <div class="qty-counter">
              <button class="qty-btn" onclick="App.handleCartQtyChange('${item.cartItemId}', -1)">-</button>
              <span class="qty-display">${item.quantity}</span>
              <button class="qty-btn" onclick="App.handleCartQtyChange('${item.cartItemId}', 1)">+</button>
            </div>
          </div>
          <div class="cart-item-price-wrap">
            <span class="cart-item-price">₹${item.unitPrice * item.quantity}</span>
            <span class="cart-item-remove-btn" onclick="App.handleRemoveCartItem('${item.cartItemId}')">Remove</span>
          </div>
        </div>
      `).join('');
    }

    // Update Summary Figures
    const subtotalEl = document.getElementById('cart-subtotal');
    const discountEl = document.getElementById('cart-discount');
    const discountRow = document.getElementById('cart-discount-row');
    const deliveryEl = document.getElementById('cart-delivery');
    const grandTotalEl = document.getElementById('cart-grand-total');

    if (subtotalEl) subtotalEl.textContent = `₹${calculations.subtotal}`;
    if (deliveryEl) deliveryEl.textContent = calculations.deliveryFee === 0 ? 'FREE' : `₹${calculations.deliveryFee}`;
    if (grandTotalEl) grandTotalEl.textContent = `₹${calculations.grandTotal}`;

    if (discountRow && discountEl) {
      if (calculations.discount > 0) {
        discountRow.style.display = 'flex';
        discountEl.textContent = `- ₹${calculations.discount}`;
      } else {
        discountRow.style.display = 'none';
      }
    }
  },

  // Open Product Details Modal
  openProductDetailModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('product-detail-modal');
    if (!modal) return;

    const weightsKeys = Object.keys(product.pricing);
    const initialWeight = weightsKeys[0];
    const initialPrice = product.pricing[initialWeight];

    const modalBody = document.getElementById('modal-detail-body');
    modalBody.innerHTML = `
      <div class="detail-grid">
        <div class="detail-gallery">
          <img src="${product.image}" alt="${product.name}" id="detail-main-img" />
          <div style="margin-top: 1rem; display: flex; gap: 0.5rem; justify-content: center;">
            <span class="badge-pure-veg"><span class="veg-icon"></span> 100% Pure Vegetarian</span>
            <span class="badge-pure-veg" style="background:#FFF9EB; color:var(--color-gold-dark); border-color:var(--color-gold);">
              ★ ${product.rating} Rating (${product.reviewsCount} Reviews)
            </span>
          </div>
        </div>

        <div class="detail-info">
          <div class="section-tag" style="margin-bottom: 0.5rem;">${product.badge || 'Sri Krishna Sweets'}</div>
          <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem;">${product.name}</h2>
          <p style="color: var(--color-text-muted); font-size: 0.95rem; margin-bottom: 1.25rem;">${product.description}</p>

          <div style="margin-bottom: 1.25rem;">
            <label style="font-size: 0.85rem; font-weight: 700; color: var(--color-text-main); display: block; margin-bottom: 0.5rem;">
              Select Pack Weight:
            </label>
            <div class="weight-selector-wrap" id="detail-weight-selector">
              ${weightsKeys.map((wt, i) => `
                <button type="button" 
                  class="weight-btn ${i === 0 ? 'active' : ''}" 
                  data-weight="${wt}" 
                  data-price="${product.pricing[wt]}">
                  ${wt} (₹${product.pricing[wt]})
                </button>
              `).join('')}
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; background: var(--color-cream-subtle); padding: 1rem; border-radius: var(--radius-md);">
            <div>
              <span style="font-size: 0.75rem; color: var(--color-text-light); text-transform: uppercase;">Total Price</span>
              <div id="detail-price-display" style="font-size: 1.6rem; font-weight: 800; color: var(--color-primary); font-family: var(--font-heading);">
                ₹${initialPrice}
              </div>
            </div>
            
            <div style="display: flex; align-items: center; gap: 0.6rem;">
              <button class="btn btn-outline" onclick="App.handleDetailAddToCart('${product.id}')">🛒 Add to Cart</button>
              <button class="btn btn-primary" onclick="App.handleDetailBuyNow('${product.id}')">Instant Buy</button>
            </div>
          </div>

          <div class="detail-pincode-box">
            <span style="font-size: 0.85rem; font-weight: 700; color: var(--color-text-main);">📍 Check Delivery to Pincode</span>
            <div class="pincode-form">
              <input type="text" id="detail-pincode-input" class="pincode-input" placeholder="e.g. 641002" maxlength="6" value="${window.appStore.savedPincode}" />
              <button class="btn btn-gold btn-sm" onclick="App.handleCheckPincode()">Check</button>
            </div>
            <div id="pincode-result-msg" style="font-size: 0.8rem; color: var(--color-veg); margin-top: 0.4rem; font-weight: 600;">
              ✓ Delivery available! Free delivery on orders above ₹499.
            </div>
          </div>

          <div style="margin-top: 0.5rem;">
            <strong style="font-size: 0.85rem; color: var(--color-text-main);">Key Ingredients:</strong>
            <div class="ingredients-chips">
              ${product.ingredients.map(ing => `<span class="ingredient-chip">${ing}</span>`).join('')}
            </div>
          </div>

          <div style="margin-top: 1rem; font-size: 0.85rem; color: var(--color-text-muted);">
            🕒 <strong>Shelf Life:</strong> ${product.shelfLife}
          </div>
        </div>
      </div>
    `;

    // Attach detail modal weight switcher
    const weightBtns = modalBody.querySelectorAll('#detail-weight-selector .weight-btn');
    const priceDisplay = modalBody.querySelector('#detail-price-display');

    weightBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        weightBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        priceDisplay.textContent = `₹${btn.dataset.price}`;
      });
    });

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  closeProductDetailModal() {
    const modal = document.getElementById('product-detail-modal');
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  },

  // Open & Close Cart Drawer
  openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (drawer && backdrop) {
      this.renderCartDrawer();
      drawer.classList.add('open');
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  },

  closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (drawer && backdrop) {
      drawer.classList.remove('open');
      backdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  },

  // Render Custom Box Builder Slots
  renderCustomBoxBuilder() {
    const slotsContainer = document.getElementById('box-slots-container');
    const sweetsListContainer = document.getElementById('box-sweets-picker');
    if (!slotsContainer || !sweetsListContainer) return;

    // Render Slots
    slotsContainer.innerHTML = window.appStore.customBoxSlots.map((slot, index) => {
      if (slot) {
        return `
          <div class="box-slot-card filled">
            <button type="button" class="slot-remove-btn" onclick="App.handleRemoveBoxSlot(${index})">✕</button>
            <img src="${slot.image}" alt="${slot.name}" style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover; margin-bottom: 0.35rem;" />
            <span class="slot-item-name">${slot.name}</span>
            <span style="font-size: 0.7rem; color: var(--color-gold-light); font-weight: 600;">250g</span>
          </div>
        `;
      } else {
        return `
          <div class="box-slot-card">
            <div class="slot-placeholder-icon">🎁</div>
            <span style="font-size: 0.8rem; color: rgba(232, 193, 112, 0.8);">Slot ${index + 1}: Empty</span>
            <span style="font-size: 0.7rem; color: rgba(255, 255, 255, 0.5);">Select sweet from list</span>
          </div>
        `;
      }
    }).join('');

    // Available sweets for custom box
    const candidateSweets = PRODUCTS.filter(p => ['traditional', 'dryfruit', 'milk', 'bengali'].includes(p.category));
    sweetsListContainer.innerHTML = candidateSweets.map(sweet => `
      <div class="picker-sweet-item" onclick="App.handleAddSweetToCustomBox('${sweet.id}')">
        <img src="${sweet.image}" alt="${sweet.name}" class="picker-sweet-img" />
        <div class="picker-sweet-info">
          <strong>${sweet.name}</strong>
          <span>+ Add 250g</span>
        </div>
      </div>
    `).join('');

    // Update Box CTA status
    const filledCount = window.appStore.customBoxSlots.filter(Boolean).length;
    const addBoxBtn = document.getElementById('add-custom-box-btn');
    const boxStatusText = document.getElementById('box-fill-status-text');

    if (boxStatusText) {
      boxStatusText.textContent = `${filledCount} of 4 Sweets Selected (Total: 1kg)`;
    }

    if (addBoxBtn) {
      addBoxBtn.disabled = filledCount < 4;
      addBoxBtn.textContent = filledCount === 4 ? '🎁 Add 1kg Custom Gift Box to Cart (₹899)' : `Select ${4 - filledCount} More Sweets to Complete Box`;
    }
  },

  // Open Checkout Modal
  openCheckoutModal() {
    if (window.appStore.cart.length === 0) {
      this.showToast('Your cart is empty! Please add sweets first.', 'warning', '⚠️');
      return;
    }

    const modal = document.getElementById('checkout-modal');
    if (!modal) return;

    this.closeCartDrawer();
    this.renderCheckoutSummary();

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  },

  renderCheckoutSummary() {
    const container = document.getElementById('checkout-order-summary');
    if (!container) return;

    const calculations = window.appStore.getCartCalculations();

    container.innerHTML = `
      <div style="background: var(--color-cream-subtle); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--color-border);">
        <h4 style="font-size: 1.1rem; color: var(--color-primary-dark); margin-bottom: 1rem; border-bottom: 1px solid var(--color-border); padding-bottom: 0.5rem;">
          Order Summary (${calculations.itemCount} items)
        </h4>

        <div style="max-height: 200px; overflow-y: auto; margin-bottom: 1rem; display: flex; flex-direction: column; gap: 0.5rem;">
          ${window.appStore.cart.map(item => `
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem;">
              <span>${item.name} (${item.weight}) x ${item.quantity}</span>
              <strong>₹${item.unitPrice * item.quantity}</strong>
            </div>
          `).join('')}
        </div>

        <div class="cart-breakdown-row">
          <span>Subtotal</span>
          <strong>₹${calculations.subtotal}</strong>
        </div>

        ${calculations.discount > 0 ? `
          <div class="cart-breakdown-row" style="color: var(--color-veg);">
            <span>Coupon Discount (${calculations.couponInfo?.code})</span>
            <strong>- ₹${calculations.discount}</strong>
          </div>
        ` : ''}

        <div class="cart-breakdown-row">
          <span>Delivery Charge</span>
          <strong>${calculations.deliveryFee === 0 ? 'FREE' : `₹${calculations.deliveryFee}`}</strong>
        </div>

        <div class="cart-breakdown-row total-row">
          <span>Grand Total</span>
          <span style="color: var(--color-primary);">₹${calculations.grandTotal}</span>
        </div>
      </div>
    `;
  },

  // Open Order Confirmation Receipt Modal
  openOrderReceiptModal(order) {
    this.closeCheckoutModal();
    const modal = document.getElementById('order-receipt-modal');
    const container = document.getElementById('order-receipt-content');
    if (!modal || !container) return;

    container.innerHTML = `
      <div class="success-check-icon">✓</div>
      <div class="section-tag" style="margin-bottom: 0.5rem;">Order Successfully Placed</div>
      <h2 style="font-size: 1.8rem; margin-bottom: 0.35rem;">Thank You, ${order.customer.name}!</h2>
      <p style="color: var(--color-text-muted); font-size: 0.95rem; margin-bottom: 1.5rem;">
        Your sweet celebration order <strong>#${order.orderId}</strong> is being freshly packed with pure cow ghee love.
      </p>

      <div class="tracking-stepper">
        <div class="step-node completed">
          <div class="step-circle">✓</div>
          <span class="step-label">Confirmed</span>
        </div>
        <div class="step-node active">
          <div class="step-circle">2</div>
          <span class="step-label">Fresh Packing</span>
        </div>
        <div class="step-node">
          <div class="step-circle">3</div>
          <span class="step-label">Dispatched</span>
        </div>
        <div class="step-node">
          <div class="step-circle">4</div>
          <span class="step-label">Delivered</span>
        </div>
      </div>

      <div style="background: var(--color-cream-bg); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 1.25rem; text-align: left; margin-bottom: 1.5rem;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.9rem;">
          <span style="color: var(--color-text-muted);">Estimated Delivery:</span>
          <strong>${order.estimatedDelivery}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.9rem;">
          <span style="color: var(--color-text-muted);">Shipping Address:</span>
          <strong>${order.shippingAddress.address}, ${order.shippingAddress.city} - ${order.shippingAddress.pincode}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
          <span style="color: var(--color-text-muted);">Payment Mode:</span>
          <strong>${order.paymentMethod} (₹${order.calculations.grandTotal})</strong>
        </div>
      </div>

      <div style="display: flex; gap: 1rem; justify-content: center;">
        <button class="btn btn-gold" onclick="window.print()">🖨️ Print Receipt</button>
        <button class="btn btn-primary" onclick="UI.closeOrderReceiptModal(); App.scrollToCatalog();">Continue Shopping</button>
      </div>
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  closeOrderReceiptModal() {
    const modal = document.getElementById('order-receipt-modal');
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  },

  // Render Testimonials & Reviews
  renderReviews(containerId = 'reviews-grid') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = REVIEWS.map(rev => `
      <div class="review-card">
        <div class="review-stars">★★★★★</div>
        <h4 class="review-title">"${rev.title}"</h4>
        <p class="review-comment">"${rev.comment}"</p>
        <div class="review-author">
          <img src="${rev.avatar}" alt="${rev.name}" class="author-avatar" />
          <div class="author-info">
            <strong>${rev.name}</strong>
            <span>${rev.location} • Verified Buyer</span>
          </div>
        </div>
      </div>
    `).join('');
  },

  // Render Why Choose Us
  renderWhyChooseUs(containerId = 'why-choose-us-grid') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = WHY_CHOOSE_US.map(item => `
      <div class="feature-card">
        <div class="feature-icon">${item.icon}</div>
        <h3 class="feature-title">${item.title}</h3>
        <p class="feature-desc">${item.desc}</p>
      </div>
    `).join('');
  }
};
