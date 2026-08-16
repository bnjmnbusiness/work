import { Component } from '@theme/component';
import { onAnimationEnd } from '@theme/utilities';
import { ThemeEvents } from '@theme/events';
import { StandardEvents, CartLinesUpdateEvent } from '@shopify/events';

/**
 * A custom element that displays a cart icon.
 *
 * @typedef {object} Refs
 * @property {HTMLElement} cartBubble - The cart bubble element.
 * @property {HTMLElement} cartBubbleText - The cart bubble text element.
 * @property {HTMLElement} cartBubbleCount - The cart bubble count element.
 *
 * @extends {Component<Refs>}
 */
class CartIcon extends Component {
  /*
   * 🔴 `cartBubbleCount` ist ABSICHTLICH keine Pflicht mehr (11.09.2026).
   * Sternifys `sternify-cart-bubble-manager.js` schreibt nach jedem Hinzufuegen
   * `textContent` direkt auf `cartBubbleText` und loescht damit das innere
   * Zaehler-Element. Horizons Basisklasse prueft die Pflichtrefs danach im
   * MutationObserver und warf: „Required ref cartBubbleCount not found in
   * component cart-icon". Das war der Fehler, den Propel Replays bei JEDEM
   * Warenkorb-Klick aufgezeichnet hat — einmal ist der Kunde danach gegangen.
   * Gefunden mit einer Setter-Falle auf dem Element, nicht durch Lesen.
   * Wo der Zaehler fehlt, schreibt diese Komponente in den Rahmen, den
   * Sternify ohnehin befuellt. Beide schreiben dieselbe Zahl.
   */
  requiredRefs = ['cartBubble', 'cartBubbleText'];

  /** Das Element, das die Zahl traegt: der Zaehler, sonst der Rahmen. */
  get zaehler() {
    return this.refs.cartBubbleCount ?? this.refs.cartBubbleText ?? null;
  }

  /** @type {number} */
  get currentCartCount() {
    return parseInt(this.zaehler?.textContent ?? '0', 10);
  }

  set currentCartCount(value) {
    const ziel = this.zaehler;
    if (ziel) ziel.textContent = value < 100 ? String(value) : '';
  }

  connectedCallback() {
    super.connectedCallback();

    document.addEventListener(StandardEvents.cartLinesUpdate, this.onCartUpdate);
    window.addEventListener('pageshow', this.onPageShow);
    this.ensureCartBubbleIsCorrect();
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    document.removeEventListener(StandardEvents.cartLinesUpdate, this.onCartUpdate);
    window.removeEventListener('pageshow', this.onPageShow);
  }

  /**
   * Handles the page show event when the page is restored from cache.
   * @param {PageTransitionEvent} event - The page show event.
   */
  onPageShow = (event) => {
    if (event.persisted) {
      this.ensureCartBubbleIsCorrect();
    }
  };

  /**
   * Handles the cart update event.
   * @param {CartLinesUpdateEvent} event - The cart update event.
   */
  onCartUpdate = (event) => {
    event.promise
      ?.then(({ cart, detail }) => {
        const itemCount = cart?.totalQuantity ?? detail?.itemCount ?? 0;

        // ⚡ v40 (26.09.2026): Liegt die Schublade offen ueber dem Symbol, ohne Animation. Sie erzwang dort
        //    eine volle Stilberechnung der Seite (gemessen 0,18 s bei 4x Drossel) vor dem Umbau der Schublade.
        this.renderCartBubble(itemCount, !document.querySelector('#cart-drawer[open]'));
      })
      .catch((error) => {
        if (error?.name !== 'AbortError') console.warn('[cart-icon] Event promise rejected:', error);
      });
  };

  /**
   * Renders the cart bubble.
   * @param {number} itemCount - The absolute number of items in the cart.
   * @param {boolean} [animate=true] - Whether to animate the bubble.
   */
  renderCartBubble = async (itemCount, animate = true) => {
    this.refs.cartBubbleCount?.classList.toggle('hidden', itemCount === 0);
    this.refs.cartBubble?.classList.toggle('visually-hidden', itemCount === 0);

    this.currentCartCount = itemCount;

    this.classList.toggle('header-actions__cart-icon--has-cart', itemCount > 0);

    sessionStorage.setItem(
      'cart-count',
      JSON.stringify({
        value: String(this.currentCartCount),
        timestamp: Date.now(),
      })
    );

    if (!animate || itemCount === 0) return;

    // Ensure element is visible before starting animation
    // Use requestAnimationFrame to ensure the browser sees the state change
    await new Promise((resolve) => requestAnimationFrame(resolve));

    if (!this.refs.cartBubble || !this.refs.cartBubbleText) return;
    this.refs.cartBubble.classList.add('cart-bubble--animating');
    await onAnimationEnd(this.refs.cartBubbleText);

    this.refs.cartBubble.classList.remove('cart-bubble--animating');
  };

  /**
   * Checks if the cart count is correct.
   */
  ensureCartBubbleIsCorrect = () => {
    // Ensure refs are available
    if (!this.zaehler) return;

    const sessionStorageCount = sessionStorage.getItem('cart-count');

    // If no session storage data, nothing to check
    if (sessionStorageCount === null) return;

    const visibleCount = (this.zaehler.textContent ?? '').trim();

    try {
      const { value, timestamp } = JSON.parse(sessionStorageCount);

      // Check if the stored count matches what's visible
      if (value === visibleCount) return;

      // Only update if timestamp is recent (within 10 seconds)
      if (Date.now() - timestamp < 10000) {
        const count = parseInt(value, 10);

        if (count >= 0) {
          this.renderCartBubble(count, false);
        }
      }
    } catch (_) {
      // no-op
    }
  };
}

if (!customElements.get('cart-icon')) {
  customElements.define('cart-icon', CartIcon);
}
