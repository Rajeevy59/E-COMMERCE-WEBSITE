const footerHTML = `
  <footer class="section-footer">
    <div class="footer-container container">
      <div class="content_1">
        <a href="index.html" style="display: flex; align-items: center; gap: 10px; text-decoration: none;">
          <svg width="36" height="36" viewBox="0 0 100 100" fill="none" xmlns="http://w3.org">
            <rect x="6" y="6" width="88" height="88" rx="20" fill="#0F172A" stroke="#0D9488" stroke-width="6"/>
            <path d="M32 30H54C61 30 66 34 66 40C66 44 63 47 59 49C64 51 68 55 68 60C68 67 62 71 54 71H32V30Z" stroke="#0D9488" stroke-width="6" stroke-linejoin="round"/>
            <circle cx="52" cy="50" r="5" fill="#14B8A6"/>
          </svg>
          <span style="font-size: 2.2rem; font-weight: 800; color: #F8FAFC; letter-spacing: -0.5px;">
            Byte<span style="color: #0D9488;">Market</span>
          </span>
        </a>
        <p>
          Welcome to ByteMarket, <br />
          your ultimate destination for
          <br />
          cutting-edge gadgets!
        </p>
        <img src="https://i.postimg.cc/Nj9dgJ98/cards.png" alt="Accepted payment cards" />
      </div>
      <div class="content_2">
        <h4>SHOPPING</h4>
        <a href="products.html">Computer Store</a>
        <a href="products.html">Laptop Store</a>
        <a href="products.html">Audio & Accessories</a>
        <a href="products.html">Sales & Discount</a>
      </div>
      <div class="content_3">
        <h4>EXPERIENCE</h4>
        <a href="./contact.html">Contact Us</a>
        <a href="./about.html">About ByteMarket</a>
        <a href="./addToCart.html">View Cart</a>
        <a href="./products.html">30-Day Returns</a>
      </div>
      <div class="content_4">
        <h4>NEWSLETTER</h4>
        <p>
          Be the first to know about new
          <br />
          arrivals, sales & promos!
        </p>
        <div class="f-mail">
          <input type="email" placeholder="Your Email" />
          <i class="bx bx-envelope"></i>
        </div>
        <hr />
      </div>
    </div>
    <div class="f-design">
      <div class="f-design-txt">
        <p>Designed & Built by Rajeev • ByteMarket E-Commerce</p>
      </div>
    </div>
  </footer>`;

const footerElem = document.querySelector(".section-footer");
if (footerElem) {
  footerElem.insertAdjacentHTML("afterbegin", footerHTML);
}
