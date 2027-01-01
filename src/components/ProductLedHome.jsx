import { Link } from "react-router-dom";
import "./ProductLedHome.css";

const demoUrl = "https://tally.so/r/GxVMM2";
const shopifyUrl = "https://apps.shopify.com/sendperplane";
const logoUrl = "/product-led/239f38e205f8d036d23616ef1671dd2e.png";

const ProductLedHome = () => (
  <div className="product-led-page">
    <header className="product-led-header">
      <Link className="product-led-brand" to="/" aria-label="Sendperplane home">
        <img src={logoUrl} alt="" />
        <span>Sendperplane</span>
      </Link>

      <nav className="product-led-nav" aria-label="Main navigation">
        <a href="#builder">Features</a>
        <a href={shopifyUrl} target="_blank" rel="noreferrer">
          Shopify app
        </a>
        <Link to="/blog">Blog</Link>
        <a className="product-led-button product-led-button-light" href={demoUrl} target="_blank" rel="noreferrer">
          Book a demo
        </a>
      </nav>

      <details className="product-led-mobile-nav">
        <summary aria-label="Open navigation menu">
          <span />
          <span />
          <span />
        </summary>
        <nav aria-label="Mobile navigation">
          <a href="#builder">Features</a>
          <a href={shopifyUrl} target="_blank" rel="noreferrer">Shopify app</a>
          <Link to="/blog">Blog</Link>
          <a href={demoUrl} target="_blank" rel="noreferrer">Book a demo</a>
        </nav>
      </details>
    </header>

    <main>
      <section className="product-led-hero">
        <h1>
          Small business.
          <br />
          <span>Big reach.</span>
        </h1>
        <div className="product-led-hero-bottom">
          <p>Contacts, landing pages, QR signups and SMS campaigns in one app.</p>
          <a className="product-led-button" href={demoUrl} target="_blank" rel="noreferrer">
            Book a demo
          </a>
        </div>
        <img
          className="product-led-dashboard"
          src="/product-led/d76240721de97f76a6b9d5028a9574a4.png"
          alt="Sendperplane dashboard with campaigns, messages sent, recipients and delivery analytics"
        />
      </section>

      <section className="product-led-pillars" aria-label="How Sendperplane works">
        <div>
          <h2>Collect</h2>
          <p>QR codes turn visitors in your shop into signups.</p>
        </div>
        <div>
          <h2>Organise</h2>
          <p>Your customers stored in lists, all in one place.</p>
        </div>
        <div>
          <h2>Send</h2>
          <p>SMS campaigns, sent now or scheduled for later.</p>
        </div>
      </section>

      <section className="product-led-section product-led-builder" id="builder">
        <div className="product-led-section-heading">
          <h2>Build your page, block by block</h2>
          <p>Add video, carousels, product bundles, countdown timers and more.</p>
        </div>
        <img
          className="product-led-product-image"
          src="/product-led/4b9aeb807df8eb52f65da880d446889d.png"
          alt="Landing page builder with a list of blocks, a phone preview and an editing panel"
        />
      </section>

      <section className="product-led-section product-led-cost">
        <div className="product-led-section-heading">
          <h2>Know the cost before you send</h2>
          <p>Personalise your message, check the estimated cost and recipients, then send.</p>
        </div>
        <img
          className="product-led-product-image"
          src="/product-led/f1fab9fd447c70805ea9f60da21dad06.png"
          alt="SMS review screen showing a personalised message, total cost and number of recipients"
        />
      </section>

      <section className="product-led-section product-led-use-cases">
        <h2>One page builder, many businesses</h2>
        <div className="product-led-cards">
          <article>
            <p className="product-led-card-type">Café</p>
            <h3>Free pastry Friday</h3>
            <p>An offer page with a countdown.</p>
          </article>
          <article>
            <p className="product-led-card-type">Online shop</p>
            <h3>Back in stock</h3>
            <p>A product bundle with stock levels.</p>
          </article>
          <article>
            <p className="product-led-card-type">Events</p>
            <h3>You are invited</h3>
            <p>A video page with signup.</p>
          </article>
        </div>
      </section>

      <section className="product-led-section product-led-blog" id="blog">
        <div className="product-led-blog-heading">
          <h2>From the blog</h2>
          <Link to="/blog">Explore all articles <span aria-hidden="true">→</span></Link>
        </div>
        <div className="product-led-blog-cards">
          <Link to="/blog">
            Customer Loyalty in Denmark: Why SMS Marketing Still Delivers Better Results Than Social Media
          </Link>
          <Link to="/blog">
            Customer Retention in Denmark: How SMS Offers Can Bring Customers Back
          </Link>
        </div>
      </section>

      <section className="product-led-cta">
        <h2>Ready to see it in action?</h2>
        <p>
          Selling on Shopify? <a href={shopifyUrl} target="_blank" rel="noreferrer">See the Sendperplane app</a>.
        </p>
        <a className="product-led-button" href={demoUrl} target="_blank" rel="noreferrer">
          Book a demo
        </a>
        <span>Sendperplane · Copenhagen</span>
      </section>
    </main>

    <footer className="product-led-footer">
      <Link className="product-led-brand" to="/">
        <img src={logoUrl} alt="" />
        <span>Sendperplane</span>
      </Link>
      <div>
        <a href="mailto:support@sendperplane.com">support@sendperplane.com</a>
        <Link to="/privacy-policy">Privacy Policy</Link>
        <Link to="/terms-of-use">Terms of Use</Link>
      </div>
      <small>© 2026 Sendperplane. All rights reserved.</small>
    </footer>
  </div>
);

export default ProductLedHome;
