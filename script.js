/**
 * Responsive SaaS Product Pricing Cards
 * Handles Monthly / Yearly billing toggle, animated price updates,
 * sliding toggle indicator positioning, keyboard accessibility, and CTA feedback.
 */

(() => {
  'use strict';

  const billingToggle = document.querySelector('.billing-toggle');
  const toggleButtons = Array.from(document.querySelectorAll('.billing-toggle__btn'));
  const pricingGrid = document.querySelector('.pricing-grid');
  const priceAmounts = Array.from(document.querySelectorAll('.price-amount'));
  const billingNotes = Array.from(document.querySelectorAll('.billing-note'));
  const planSavingsBadges = Array.from(document.querySelectorAll('.plan-savings'));
  const billingStatus = document.getElementById('billing-status');
  const ctaButtons = Array.from(document.querySelectorAll('[data-select-plan]'));

  const toast = document.getElementById('selection-toast');
  const toastMessage = document.getElementById('selection-toast-message');
  const toastClose = document.getElementById('selection-toast-close');

  if (!billingToggle || toggleButtons.length === 0) {
    return;
  }

  let currentCycle = 'monthly';
  let priceTimerId = null;
  let toastTimerId = null;

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Positions the sliding pill indicator behind the active toggle button.
   */
  const syncToggleIndicator = () => {
    const activeButton = toggleButtons.find((btn) => btn.dataset.planCycle === currentCycle);
    if (!activeButton) return;

    billingToggle.style.setProperty('--indicator-x', `${activeButton.offsetLeft}px`);
    billingToggle.style.setProperty('--indicator-width', `${activeButton.offsetWidth}px`);
  };

  /**
   * Updates all plan prices, billing notes, and annual savings badges.
   * @param {'monthly' | 'yearly'} cycle
   */
  const applyBillingCycle = (cycle) => {
    if (cycle === currentCycle) return;
    currentCycle = cycle;

    const isYearly = cycle === 'yearly';
    billingToggle.dataset.billing = cycle;

    toggleButtons.forEach((btn) => {
      const isActive = btn.dataset.planCycle === cycle;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (pricingGrid) {
      pricingGrid.classList.toggle('is-yearly', isYearly);
    }

    syncToggleIndicator();

    // Update price numbers with a subtle fade/slide transition
    if (priceTimerId) {
      window.clearTimeout(priceTimerId);
    }

    const updateValues = () => {
      priceAmounts.forEach((el) => {
        const nextValue = isYearly ? el.dataset.yearly : el.dataset.monthly;
        if (nextValue) {
          el.textContent = nextValue;
        }
        el.classList.remove('is-updating');
      });

      billingNotes.forEach((note) => {
        const text = isYearly ? note.dataset.yearlyText : note.dataset.monthlyText;
        if (text) {
          note.textContent = text;
        }
      });

      planSavingsBadges.forEach((badge) => {
        badge.hidden = !isYearly;
      });
    };

    if (prefersReducedMotion()) {
      updateValues();
    } else {
      priceAmounts.forEach((el) => el.classList.add('is-updating'));
      priceTimerId = window.setTimeout(updateValues, 140);
    }

    if (billingStatus) {
      billingStatus.textContent = isYearly
        ? 'Showing discounted yearly rates, billed annually.'
        : 'Showing monthly rates. Switch to yearly for annual billing savings.';
    }
  };

  /**
   * Displays a non-intrusive toast confirming the selected plan and current rate.
   * @param {string} planName
   * @param {HTMLElement} card
   */
  const showSelectionToast = (planName, card) => {
    if (!toast || !toastMessage) return;

    const priceEl = card?.querySelector('.price-amount');
    const price = priceEl
      ? currentCycle === 'yearly'
        ? priceEl.dataset.yearly
        : priceEl.dataset.monthly
      : '';
    const billingLabel = currentCycle === 'yearly' ? 'billed annually' : 'billed monthly';

    toastMessage.textContent = `${planName} plan selected — $${price}/month (${billingLabel}).`;
    toast.hidden = false;

    if (toastTimerId) {
      window.clearTimeout(toastTimerId);
    }
    toastTimerId = window.setTimeout(() => {
      toast.hidden = true;
    }, 4500);
  };

  const hideSelectionToast = () => {
    if (!toast) return;
    toast.hidden = true;
    if (toastTimerId) {
      window.clearTimeout(toastTimerId);
      toastTimerId = null;
    }
  };

  // Toggle button click & keyboard arrow support
  toggleButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const targetCycle = btn.dataset.planCycle;
      if (targetCycle === 'monthly' || targetCycle === 'yearly') {
        applyBillingCycle(targetCycle);
      }
    });

    btn.addEventListener('keydown', (event) => {
      let nextIndex = null;

      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIndex = (index + 1) % toggleButtons.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIndex = (index - 1 + toggleButtons.length) % toggleButtons.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = toggleButtons.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        const nextBtn = toggleButtons[nextIndex];
        nextBtn.focus();
        const targetCycle = nextBtn.dataset.planCycle;
        if (targetCycle === 'monthly' || targetCycle === 'yearly') {
          applyBillingCycle(targetCycle);
        }
      }
    });
  });

  // Plan CTA button interactions
  ctaButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const planName = button.dataset.selectPlan || 'Selected';
      const card = button.closest('.pricing-card');
      showSelectionToast(planName, card);
    });
  });

  if (toastClose) {
    toastClose.addEventListener('click', hideSelectionToast);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toast && !toast.hidden) {
      hideSelectionToast();
    }
  });

  // Keep toggle indicator aligned across viewport changes and font loading
  window.addEventListener('resize', syncToggleIndicator);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(syncToggleIndicator);
    observer.observe(billingToggle);
  }

  window.requestAnimationFrame(syncToggleIndicator);
})();
