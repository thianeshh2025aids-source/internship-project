import { useEffect, useState } from 'react'

const products = [
  {
    id: 1,
    name: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: '$109.95',
    image: '/products/product-1.webp',
    description: 'A durable everyday backpack with a padded laptop compartment and plenty of organized storage.',
  },
  {
    id: 2,
    name: 'Mens Casual Premium Slim Fit T-Shirts',
    price: '$22.30',
    image: '/products/product-2.webp',
    description: 'A soft, comfortable slim-fit shirt made for casual everyday wear.',
  },
  {
    id: 3,
    name: 'Mens Cotton Jacket',
    price: '$55.99',
    image: '/products/product-3.webp',
    description: 'A versatile cotton jacket designed for comfort and layering in cooler weather.',
  },
  {
    id: 4,
    name: 'Mens Casual Slim Fit',
    price: '$15.99',
    image: '/products/product-4.webp',
    description: 'A clean, classic slim-fit essential for relaxed and smart-casual outfits.',
  },
  {
    id: 5,
    name: "John Hardy Women's Legends Naga",
    price: '$695.00',
    image: '/products/product-5.webp',
    description: 'A distinctive handcrafted-inspired gold and silver statement piece.',
  },
  {
    id: 6,
    name: 'Solid Gold Petite Micropave',
    price: '$168.00',
    image: '/products/product-6.webp',
    description: 'A petite gold-toned micropave design with a polished, elegant finish.',
  },
]

const getPage = () => window.location.hash.replace('#/', '').replace('#', '') || 'home'

const Register = () => {
  const [page, setPage] = useState(getPage)

  useEffect(() => {
    const handleHashChange = () => setPage(getPage())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const [route, productId] = page.split('/')
  const selectedProduct = products.find((product) => String(product.id) === productId) || products[0]
  const navigate = (target) => {
    window.location.hash = target
  }

  return (
    <div className="products-page">
      <nav className="products-nav" aria-label="Main navigation">
        {[
          ['home', 'Home'],
          ['about', 'About'],
          ['service', 'Service'],
          ['contact', 'Contact'],
          ['products', 'Products'],
          ['product-details', 'Product Details'],
        ].map(([target, label]) => (
          <a
            key={target}
            href={`#${target}`}
            className={route === target ? 'active' : ''}
            aria-current={route === target ? 'page' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>

      <main className="products-main">
        {route === 'home' && (
          <section className="page-hero">
            <p className="eyebrow">Welcome to our store</p>
            <h1>Discover quality products</h1>
            <p>Shop thoughtfully selected products for everyday comfort and style.</p>
            <button type="button" className="details-button" onClick={() => navigate('products')}>
              Shop Products
            </button>
          </section>
        )}

        {route === 'about' && (
          <section className="content-page">
            <h1>About Us</h1>
            <p>We make online shopping simple by offering reliable products, clear information, and friendly support.</p>
          </section>
        )}

        {route === 'service' && (
          <section className="content-page">
            <h1>Our Services</h1>
            <div className="info-grid">
              <article><h2>Fast Delivery</h2><p>Quick and dependable shipping to your doorstep.</p></article>
              <article><h2>Secure Checkout</h2><p>A smooth, safe purchasing experience.</p></article>
              <article><h2>Customer Support</h2><p>Helpful assistance whenever you need it.</p></article>
            </div>
          </section>
        )}

        {route === 'contact' && (
          <section className="content-page">
            <h1>Contact Us</h1>
            <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
              <label>Name<input name="name" type="text" required /></label>
              <label>Email<input name="email" type="email" required /></label>
              <label>Message<textarea name="message" rows="5" required /></label>
              <button type="submit" className="details-button">Send Message</button>
            </form>
          </section>
        )}

        {route === 'products' && (
          <section>
            <div className="products-heading">
              <h1>Products Page</h1>
              <p>Welcome to the Products page!</p>
            </div>
            <div className="products-grid" aria-label="Products">
              {products.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image-wrap">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <h2>{product.name}</h2>
                  <p className="product-price">{product.price}</p>
                  <button
                    type="button"
                    className="details-button"
                    onClick={() => navigate(`product-details/${product.id}`)}
                  >
                    View Details
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {(route === 'product-details' || route === 'product') && (
          <section className="product-detail">
            <button type="button" className="back-button" onClick={() => navigate('products')}>
              ← Back to Products
            </button>
            <div className="detail-card">
              <div className="detail-image">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
              </div>
              <div className="detail-copy">
                <p className="eyebrow">Product Details</p>
                <h1>{selectedProduct.name}</h1>
                <p className="detail-price">{selectedProduct.price}</p>
                <p>{selectedProduct.description}</p>
                <button type="button" className="details-button">Add to Cart</button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default Register
