import './style.css'

const products = [
  {
    id: 1,
    name: 'Ink Shot Espresso',
    category: 'Coffee',
    price: '$4.50',
    description: 'A short, intense espresso with a dark cocoa finish and a clean citrus lift.',
    details:
      'Pulled as a double shot and served with sparkling water on the side, this house espresso is built for customers who want a sharp, vivid coffee moment before diving back into the day.',
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Panel Break Latte',
    category: 'Coffee',
    price: '$6.25',
    description: 'Velvety milk, brown sugar sweetness, and a dramatic line of espresso art.',
    details:
      'Our signature latte balances mellow sweetness with roasted depth. The finish is soft, rounded, and easy to pair with pastries or cupcakes.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    badge: 'Signature',
  },
  {
    id: 3,
    name: 'Speed Line Cold Brew',
    category: 'Coffee',
    price: '$5.75',
    description: 'Slow-steeped cold brew with caramel notes and a crisp, bold finish.',
    details:
      'Brewed for 18 hours and poured over clear ice, this cup is refreshing, low-acid, and built for warm afternoons or a fast caffeine reset.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    badge: 'Iced Favorite',
  },
  {
    id: 4,
    name: 'Matcha Monologue',
    category: 'Tea',
    price: '$5.95',
    description: 'Stone-ground matcha whisked smooth with creamy milk and light vanilla.',
    details:
      'This drink keeps the grassy brightness of ceremonial-style matcha while rounding it with gentle sweetness for a soft, readable finish.',
    image:
      'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80',
    badge: 'Smooth',
  },
  {
    id: 5,
    name: 'Quiet Scene Earl Grey',
    category: 'Tea',
    price: '$4.80',
    description: 'Fragrant black tea with bergamot brightness and a warm floral edge.',
    details:
      'Served in a generous pot for lingering conversations, this blend stays crisp without turning bitter and works especially well with buttery pastry layers.',
    image:
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80',
    badge: 'Classic',
  },
  {
    id: 6,
    name: 'Bubble Caption Hojicha',
    category: 'Tea',
    price: '$5.40',
    description: 'Roasted green tea latte with nutty warmth and a toasted aroma.',
    details:
      'Hojicha brings a calmer, low-caffeine profile with a roasted finish that feels cozy and dessert-friendly, especially in the evening.',
    image:
      'https://images.unsplash.com/photo-1515442261605-65987783cb6a?auto=format&fit=crop&w=900&q=80',
    badge: 'Cozy Pick',
  },
  {
    id: 7,
    name: 'Cherry Pop Cupcake',
    category: 'Cupcakes',
    price: '$4.90',
    description: 'Vanilla sponge topped with cherry frosting and comic-red sugar pearls.',
    details:
      'A bright, playful cupcake with soft crumb and fruit-forward frosting. It is designed to feel cheerful without becoming overly sweet.',
    image:
      'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80',
    badge: 'Bright',
  },
  {
    id: 8,
    name: 'Midnight Cocoa Cupcake',
    category: 'Cupcakes',
    price: '$5.10',
    description: 'Dark chocolate cake crowned with whipped mocha cream and cocoa dust.',
    details:
      'Deep chocolate notes meet airy cream for a cupcake that reads rich and dramatic while staying balanced enough for coffee pairing.',
    image:
      'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=900&q=80',
    badge: 'Rich',
  },
  {
    id: 9,
    name: 'Strawberry Spark Panel',
    category: 'Cupcakes',
    price: '$4.95',
    description: 'Fresh strawberry buttercream with a light sponge and cream-filled center.',
    details:
      'This cupcake leans soft, bright, and airy with enough fruit acidity to keep the sweetness tight and clean.',
    image:
      'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
    badge: 'Fresh',
  },
  {
    id: 10,
    name: 'Crisp Turnover Arc',
    category: 'Pastries',
    price: '$4.60',
    description: 'Flaky apple turnover with cinnamon filling and a glossy sugar finish.',
    details:
      'Baked for shattering layers and a jammy apple core, this pastry is built for customers who want a classic cafe counter staple done cleanly.',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
    badge: 'Flaky',
  },
  {
    id: 11,
    name: 'Storyboard Croissant',
    category: 'Pastries',
    price: '$4.85',
    description: 'Butter-forward croissant with audible layers and a golden finish.',
    details:
      'This all-butter croissant focuses on crisp exterior layers and a tender honeycomb crumb, ideal beside espresso or black tea.',
    image:
      'https://images.unsplash.com/photo-1555507036-ab794f4afe5a?auto=format&fit=crop&w=900&q=80',
    badge: 'House Bake',
  },
  {
    id: 12,
    name: 'Cream Frame Danish',
    category: 'Pastries',
    price: '$5.35',
    description: 'Custard danish finished with berries and a light shine of apricot glaze.',
    details:
      'A soft-centered pastry that mixes creamy custard with tart berries for a polished cafe case favorite.',
    image:
      'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=900&q=80',
    badge: 'Sweet Balance',
  },
  {
    id: 13,
    name: 'Summer Splash Yuzu Tonic',
    category: 'Seasonal Specials',
    price: '$6.40',
    description: 'Sparkling yuzu coffee tonic with citrus lift and a crisp bitter finish.',
    details:
      'This seasonal drink cuts espresso with bright tonic and fragrant yuzu for a refreshing, graphic contrast between sweet citrus and coffee bite.',
    image:
      'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=900&q=80',
    badge: 'Seasonal',
  },
  {
    id: 14,
    name: 'Autumn Ink Mont Blanc',
    category: 'Seasonal Specials',
    price: '$6.75',
    description: 'Chestnut cream dessert with soft sponge, cocoa dust, and warm spice.',
    details:
      'A richer seasonal dessert with layered chestnut cream and subtle spice, designed to feel cozy, elegant, and distinctly cafe-forward.',
    image:
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80',
    badge: 'Limited Run',
  },
]

const categories = ['All', ...new Set(products.map((product) => product.category))]
const logoPath = `${import.meta.env.BASE_URL}mangaHouseLogo.svg`

const redeemProfile = {
  userName: 'Aiko Bennett',
  memberSince: 'March 2026',
  shirtId: 'EL-MH-0217',
  tier: 'Layer Collector',
  tapsThisMonth: 18,
  redeemableCoffees: 3,
  totalBeans: 42,
  nextRewardAt: 48,
  favoriteDrink: 'Panel Break Latte',
  lastTap: 'Today, 3:14 PM',
}

const redeemHistory = [
  {
    reward: 'Panel Break Latte',
    cost: 12,
    status: 'Ready to claim',
  },
  {
    reward: 'Ink Shot Espresso',
    cost: 12,
    status: 'Redeemed last week',
  },
  {
    reward: 'Speed Line Cold Brew',
    cost: 18,
    status: 'Unlocked for weekend drop',
  },
]

const app = document.querySelector('#app')

let grid = null
let modal = null
let modalImage = null
let modalCategory = null
let modalTitle = null
let modalPrice = null
let modalDescription = null
let filterButtons = []

function renderHomePage() {
  return `
  <div class="page-shell">
    <header class="topbar">
      <a class="logo-mark" href="#hero" aria-label="MangaHouse home">
        <img class="logo-image" src="${logoPath}" alt="MangaHouse logo" />
        <span class="logo-copy">
          <strong>MangaHouse</strong>
          <span>A home for manga and coffee</span>
        </span>
      </a>

      <nav class="topnav" aria-label="Primary">
        <a href="#hero">Intro</a>
        <a href="#menu">Products</a>
        <a href="#visit">Visit</a>
      </nav>
    </header>

    <main>
      <section class="hero-panel" id="hero">
        <div class="hero-copy panel ink-panel reveal">
          <p class="eyebrow">Manga-inspired cafe showcase</p>
          <h1>Bold coffee. Cozy sugar. Comic-panel energy.</h1>
          <p class="hero-text">
            MangaHouse turns a simple cafe menu into a graphic browsing experience with real product photography,
            ink-heavy framing, and quick category filters that stay easy to read on any screen.
          </p>
          <div class="hero-actions">
            <a class="action action-primary" href="#menu">Browse the Menu</a>
            <a class="action action-secondary" href="#visit">Plan a Visit</a>
          </div>
        </div>

        <aside class="hero-showcase reveal" aria-label="Featured picks">
          <article class="feature-card stamp-card">
            <span class="speech-tag">Featured Drink</span>
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
              alt="Panel Break Latte with latte art"
            />
            <div>
              <h2>Panel Break Latte</h2>
              <p>Silky milk, brown sugar warmth, and artful espresso contrast.</p>
            </div>
          </article>
        </aside>

        <div class="collab-panel panel reveal" aria-label="Collaboration with Exposed Layers">
          <div class="collab-copy">
            <p class="eyebrow">Collaboration</p>
            <h2>Exposed Layers x MangaHouse</h2>
            <p>
              We are teaming up with Exposed Layers on limited-run NFC T-shirts that turn every tap into a reward.
              Each time a customer taps the chip in the shirt, a Layer Bean is added to their collab balance and
              collected beans can be redeemed for free coffee at MangaHouse.
            </p>
            <div class="collab-stats" aria-label="How the collaboration redemption works">
              <article class="collab-stat">
                <strong>1 tap</strong>
                <span>adds 1 Layer Bean to your shirt profile</span>
              </article>
              <article class="collab-stat">
                <strong>12 beans</strong>
                <span>redeem one house coffee from the collab menu</span>
              </article>
              <article class="collab-stat">
                <strong>Live perks</strong>
                <span>unlock menu drops, collab stories, and special event rewards</span>
              </article>
            </div>
            <div class="hero-actions collab-actions">
              <a class="action action-secondary" href="#redeem">Redeem Coffee</a>
            </div>
          </div>
          <div class="collab-gallery" role="list" aria-label="Exposed Layers NFC shirt mockups">
            <figure class="collab-shot" role="listitem">
              <img
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
                alt="Dummy white Exposed Layers collaboration T-shirt mockup"
                loading="lazy"
              />
              <figcaption>NFC Tee 01</figcaption>
            </figure>
            <figure class="collab-shot" role="listitem">
              <img
                src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=80"
                alt="Dummy black Exposed Layers collaboration T-shirt mockup"
                loading="lazy"
              />
              <figcaption>NFC Tee 02</figcaption>
            </figure>
            <figure class="collab-shot" role="listitem">
              <img
                src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=80"
                alt="Dummy oversized Exposed Layers collaboration T-shirt mockup"
                loading="lazy"
              />
              <figcaption>NFC Tee 03</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section class="menu-section" id="menu">
        <div class="section-heading reveal">
          <div>
            <p class="eyebrow">Menu archive</p>
            <h2>Browse drinks and desserts</h2>
          </div>
          <p class="section-copy">
            Use category filters to narrow the grid, then open any card for a larger image and a fuller tasting note.
          </p>
        </div>

        <div class="filter-bar reveal" role="toolbar" aria-label="Filter products by category">
          ${categories
            .map(
              (category, index) => `
                <button
                  class="filter-chip${index === 0 ? ' is-active' : ''}"
                  type="button"
                  data-category="${category}"
                  aria-pressed="${index === 0 ? 'true' : 'false'}"
                >
                  ${category}
                </button>
              `,
            )
            .join('')}
        </div>

        <div class="product-grid" id="product-grid" aria-live="polite"></div>
      </section>

      <section class="visit-section reveal" id="visit">
        <div class="visit-card panel ink-panel">
          <div>
            <p class="eyebrow">Visit MangaHouse</p>
            <h2>Drop by for espresso, sketches, and a pastry break.</h2>
            <p class="section-copy">
              Mock contact details are included for this first release so the full layout is ready before live business information is finalized.
            </p>
          </div>

          <dl class="visit-grid">
            <div>
              <dt>Address</dt>
              <dd>108 Ink Street, Panel Town, JP 10110</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>Mon-Sun, 8:00 AM to 8:00 PM</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd><a href="mailto:hello@mangahouse.example">hello@mangahouse.example</a></dd>
            </div>
            <div>
              <dt>Social</dt>
              <dd>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                <a href="https://x.com" target="_blank" rel="noreferrer">X</a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <p>MangaHouse. A home for manga and coffee.</p>
      <p>Photography uses free web-hosted cafe imagery for mock presentation.</p>
    </footer>
  </div>

  <div class="modal" id="product-modal" aria-hidden="true">
    <div class="modal-backdrop" data-close-modal="true"></div>
    <div class="modal-dialog panel" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button class="modal-close" type="button" aria-label="Close product details" data-close-modal="true">Close</button>
      <div class="modal-media-wrap">
        <img class="modal-media" src="" alt="" />
      </div>
      <div class="modal-copy">
        <p class="mini-label" id="modal-category"></p>
        <h2 id="modal-title"></h2>
        <p class="modal-price" id="modal-price"></p>
        <p id="modal-description"></p>
      </div>
    </div>
  </div>
`

}

function renderRedeemPage() {
  const progressPercent = Math.min(
    100,
    Math.round((redeemProfile.totalBeans / redeemProfile.nextRewardAt) * 100),
  )

  return `
  <div class="page-shell redeem-shell">
    <header class="topbar">
      <a class="logo-mark" href="#hero" aria-label="MangaHouse home">
        <img class="logo-image" src="${logoPath}" alt="MangaHouse logo" />
        <span class="logo-copy">
          <strong>MangaHouse</strong>
          <span>A home for manga and coffee</span>
        </span>
      </a>

      <nav class="topnav" aria-label="Primary">
        <a href="#hero">Home</a>
        <a href="#visit">Visit</a>
        <a href="#redeem">Redeem</a>
      </nav>
    </header>

    <main class="redeem-page">
      <section class="redeem-hero panel ink-panel reveal">
        <div>
          <p class="eyebrow">Exposed Layers loyalty</p>
          <h1>Redeem your collab taps for coffee.</h1>
          <p class="hero-text">
            Mock member profile for the NFC T-shirt campaign. Every shirt tap adds Layer Beans and every 12 beans
            can be exchanged for a house coffee at MangaHouse.
          </p>
          <div class="hero-actions">
            <a class="action action-secondary" href="#hero">Back to home</a>
          </div>
        </div>

        <div class="redeem-card-stack">
          <article class="redeem-profile-card panel">
            <p class="mini-label">Fake member</p>
            <h2>${redeemProfile.userName}</h2>
            <p class="section-copy">
              Shirt ID ${redeemProfile.shirtId} • ${redeemProfile.tier} • Member since ${redeemProfile.memberSince}
            </p>
            <dl class="redeem-profile-grid">
              <div>
                <dt>Last tap</dt>
                <dd>${redeemProfile.lastTap}</dd>
              </div>
              <div>
                <dt>Favorite drink</dt>
                <dd>${redeemProfile.favoriteDrink}</dd>
              </div>
            </dl>
          </article>
        </div>
      </section>

      <section class="redeem-dashboard reveal">
        <div class="redeem-metrics">
          <article class="redeem-metric panel">
            <p class="mini-label">This month</p>
            <strong>${redeemProfile.tapsThisMonth}</strong>
            <span>T-shirt taps recorded</span>
          </article>
          <article class="redeem-metric panel accent-panel">
            <p class="mini-label">Available now</p>
            <strong>${redeemProfile.redeemableCoffees}</strong>
            <span>Redeemable coffees</span>
          </article>
          <article class="redeem-metric panel">
            <p class="mini-label">Layer Beans</p>
            <strong>${redeemProfile.totalBeans}</strong>
            <span>Total saved on profile</span>
          </article>
        </div>

        <div class="redeem-layout">
          <article class="redeem-wallet panel">
            <div class="redeem-wallet-header">
              <div>
                <p class="eyebrow">Coffee wallet</p>
                <h2>Ready rewards</h2>
              </div>
              <span class="speech-tag">12 beans per coffee</span>
            </div>
            <p class="section-copy">
              Aiko has enough points to claim up to ${redeemProfile.redeemableCoffees} drinks today. This mock button
              simulates the checkout handoff for in-store redemption.
            </p>
            <button class="redeem-cta" type="button">Redeem 1 Coffee</button>
            <div class="progress-track" aria-label="Progress to next reward">
              <span class="progress-fill" style="width: ${progressPercent}%"></span>
            </div>
            <p class="progress-copy">${redeemProfile.totalBeans} / ${redeemProfile.nextRewardAt} beans toward the next bonus reward.</p>
          </article>

          <article class="redeem-history panel">
            <p class="eyebrow">Reward activity</p>
            <h2>Recent unlocks</h2>
            <div class="redeem-history-list" role="list">
              ${redeemHistory
                .map(
                  (entry) => `
                    <div class="redeem-history-item" role="listitem">
                      <div>
                        <strong>${entry.reward}</strong>
                        <p>${entry.status}</p>
                      </div>
                      <span>${entry.cost} beans</span>
                    </div>
                  `,
                )
                .join('')}
            </div>
          </article>
        </div>
      </section>
    </main>
  </div>
`
}

function cacheHomeElements() {
  grid = document.querySelector('#product-grid')
  modal = document.querySelector('#product-modal')
  modalImage = modal?.querySelector('.modal-media') ?? null
  modalCategory = modal?.querySelector('#modal-category') ?? null
  modalTitle = modal?.querySelector('#modal-title') ?? null
  modalPrice = modal?.querySelector('#modal-price') ?? null
  modalDescription = modal?.querySelector('#modal-description') ?? null
  filterButtons = [...document.querySelectorAll('.filter-chip')]
}

function getCurrentRoute() {
  return window.location.hash === '#redeem' ? 'redeem' : 'home'
}

function renderApp() {
  document.body.classList.remove('modal-open')
  activeProductId = null
  lastTrigger = null

  app.innerHTML = getCurrentRoute() === 'redeem' ? renderRedeemPage() : renderHomePage()

  if (getCurrentRoute() === 'home') {
    cacheHomeElements()
    renderProducts()
    syncFilterButtons()
    return
  }

  grid = null
  modal = null
  modalImage = null
  modalCategory = null
  modalTitle = null
  modalPrice = null
  modalDescription = null
  filterButtons = []
}

let activeCategory = 'All'
let activeProductId = null
let lastTrigger = null

function renderProducts() {
  if (!grid) {
    return
  }

  const visibleProducts =
    activeCategory === 'All'
      ? products
      : products.filter((product) => product.category === activeCategory)

  grid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card panel reveal" data-product-id="${product.id}">
          <div class="product-media-wrap">
            <img class="product-media" src="${product.image}" alt="${product.name}" loading="lazy" />
            <span class="speech-tag product-badge">${product.badge}</span>
          </div>
          <div class="product-body">
            <div class="product-meta">
              <p class="mini-label">${product.category}</p>
              <strong>${product.price}</strong>
            </div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <button class="detail-button" type="button" data-product-id="${product.id}">Open details</button>
          </div>
        </article>
      `,
    )
    .join('')
}

function syncFilterButtons() {
  if (!filterButtons.length) {
    return
  }

  filterButtons.forEach((button) => {
    const isActive = button.dataset.category === activeCategory
    button.classList.toggle('is-active', isActive)
    button.setAttribute('aria-pressed', String(isActive))
  })
}

function openModal(productId, trigger) {
  if (!modal || !modalImage || !modalCategory || !modalTitle || !modalPrice || !modalDescription) {
    return
  }

  const product = products.find((item) => item.id === productId)

  if (!product) {
    return
  }

  activeProductId = productId
  lastTrigger = trigger
  modalImage.src = product.image
  modalImage.alt = product.name
  modalCategory.textContent = product.category
  modalTitle.textContent = product.name
  modalPrice.textContent = product.price
  modalDescription.textContent = product.details

  modal.classList.add('is-open')
  modal.setAttribute('aria-hidden', 'false')
  document.body.classList.add('modal-open')
  modal.querySelector('.modal-close').focus()
}

function closeModal() {
  if (!modal) {
    return
  }

  if (!modal.classList.contains('is-open')) {
    return
  }

  activeProductId = null
  modal.classList.remove('is-open')
  modal.setAttribute('aria-hidden', 'true')
  document.body.classList.remove('modal-open')

  if (lastTrigger instanceof HTMLElement) {
    lastTrigger.focus()
  }
}

document.addEventListener('click', (event) => {
  const filterButton = event.target.closest('.filter-chip')
  const detailButton = event.target.closest('.detail-button')
  const closeTrigger = event.target.closest('[data-close-modal="true"]')

  if (filterButton) {
    activeCategory = filterButton.dataset.category
    syncFilterButtons()
    renderProducts()
    return
  }

  if (detailButton) {
    openModal(Number(detailButton.dataset.productId), detailButton)
    return
  }

  if (closeTrigger) {
    closeModal()
  }
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && activeProductId !== null) {
    closeModal()
  }
})

window.addEventListener('hashchange', renderApp)

renderApp()
