<template>
  <footer class="modern-footer">
    <div class="footer-container">
      <!-- Company Info -->
      <div class="footer-section">
        <h3 class="footer-logo">Sustainable Tourism</h3>
        <p class="footer-tagline">Creating unforgettable Kenyan experiences with a positive impact on communities and wildlife.</p>
        <div class="social-links">
          <a href="#" class="social-icon" aria-label="Instagram">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="#" class="social-icon" aria-label="Facebook">
            <i class="fab fa-facebook-f"></i>
          </a>
          <a href="#" class="social-icon" aria-label="WhatsApp">
            <i class="fab fa-whatsapp"></i>
          </a>
          <a href="#" class="social-icon" aria-label="Twitter">
            <i class="fab fa-twitter"></i>
          </a>
        </div>
      </div>

      <!-- Quick Links -->
      <div class="footer-section">
        <h4 class="footer-heading">Quick Links</h4>
        <ul class="footer-links">
          <li><router-link to="/about">About Us</router-link></li>
          <li><router-link to="/destinations">Destinations</router-link></li>
          <li><router-link to="/tours">Tours</router-link></li>
          <li><router-link to="/sustainability">Sustainability</router-link></li>
          <li><router-link to="/contact">Contact</router-link></li>
        </ul>
      </div>

      <!-- Contact Info -->
      <div class="footer-section">
        <h4 class="footer-heading">Contact Us</h4>
        <div class="contact-info">
          <p><i class="fas fa-envelope"></i> info@sustainabletourism.com</p>
          <p><i class="fas fa-phone"></i> +254 700 000000</p>
          <p><i class="fas fa-map-marker-alt"></i> Nairobi, Kenya</p>
        </div>
      </div>

      <!-- Newsletter -->
      <div class="footer-section">
        <h4 class="footer-heading">Newsletter</h4>
        <p>Subscribe for travel tips and exclusive offers</p>
        <form class="newsletter-form">
          <input type="email" placeholder="Your email address" required>
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </div>

    <!-- Copyright -->
    <div class="footer-bottom">
      <div class="container">
        <p>&copy; {{ new Date().getFullYear() }} Sustainable Tourism. All rights reserved.</p>
        <div class="legal-links">
          <router-link to="/privacy-policy">Privacy Policy</router-link>
          <router-link to="/terms-of-use">Terms of Use</router-link>
          <router-link to="/cookie-policy">Cookie Policy</router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter'
}
</script>

<style scoped>
/* Footer Styles */
.modern-footer {
  background: #1a3f1a;
  color: #fff;
  padding: 60px 0 0;
  font-family: 'Poppins', sans-serif;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
}

.footer-section {
  margin-bottom: 30px;
}

.footer-logo {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 15px;
  color: #fff;
}

.footer-tagline {
  color: #bbb;
  margin-bottom: 20px;
  line-height: 1.6;
}

.social-links {
  display: flex;
  gap: 15px;
  margin-top: 20px;
}

.social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  color: #fff;
  transition: all 0.3s ease;
  text-decoration: none;
}

.social-icon:hover {
  background: #4CAF50;
  transform: translateY(-3px);
}

.footer-heading {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #fff;
  position: relative;
  padding-bottom: 10px;
}

.footer-heading:after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 40px;
  height: 2px;
  background: #4CAF50;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 12px;
}

.footer-links a {
  color: #bbb;
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-block;
}

.footer-links a:hover {
  color: #4CAF50;
  transform: translateX(5px);
}

.contact-info p {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  color: #bbb;
}

.contact-info i {
  margin-right: 10px;
  color: #4CAF50;
  width: 20px;
  text-align: center;
}

.newsletter-form {
  display: flex;
  margin-top: 20px;
}

.newsletter-form input {
  flex: 1;
  padding: 12px 15px;
  border: none;
  border-radius: 4px 0 0 4px;
  font-size: 14px;
  outline: none;
}

.newsletter-form button {
  background: #4CAF50;
  color: white;
  border: none;
  padding: 0 20px;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.newsletter-form button:hover {
  background: #3e8e41;
}

.footer-bottom {
  background: rgba(0, 0, 0, 0.2);
  padding: 15px 0;
  margin-top: 40px;
}

.footer-bottom .container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.footer-bottom p {
  margin: 0;
  color: #aaa;
  font-size: 14px;
}

.legal-links {
  display: flex;
  gap: 20px;
}

.legal-links a {
  color: #aaa;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s ease;
}

.legal-links a:hover {
  color: #4CAF50;
}

/* Responsive Design */
@media (max-width: 768px) {
  .footer-container {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .footer-bottom .container {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }
  
  .legal-links {
    margin-top: 10px;
  }
}
</style>
