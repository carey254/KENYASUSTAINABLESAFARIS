<template>
  <div class="contact-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="container">
        <h1>Get In Touch</h1>
        <p>We'd love to hear from you. Reach out to start planning your sustainable Kenyan adventure.</p>
      </div>
    </div>

    <!-- Contact Section -->
    <section class="contact-section">
      <div class="container">
        <div class="contact-wrapper">
          <!-- Contact Form -->
          <div class="contact-form">
            <h2>Send Us a Message</h2>
            <p>Have questions? Fill out the form below and our team will get back to you within 24 hours.</p>
            
            <form @submit.prevent="submitForm" class="form">
              <div class="form-group">
                <input type="text" v-model="formData.name" placeholder="Your Name" required>
              </div>
              <div class="form-group">
                <input type="email" v-model="formData.email" placeholder="Your Email" required>
              </div>
              <div class="form-group">
                <input type="tel" v-model="formData.phone" placeholder="Phone Number">
              </div>
              <div class="form-group">
                <select v-model="formData.subject" required>
                  <option value="" disabled selected>Select Subject</option>
                  <option value="safari">Safari Booking</option>
                  <option value="custom">Custom Tour</option>
                  <option value="group">Group Travel</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>
              <div class="form-group">
                <textarea v-model="formData.message" placeholder="Your Message" rows="5" required></textarea>
              </div>
              <button type="submit" class="submit-btn">Send Message</button>
            </form>
          </div>

          <!-- Contact Info -->
          <div class="contact-info">
            <div class="info-box">
              <div class="icon">
                <span class="emoji">🌍</span>
              </div>
              <div class="content">
                <h3>Our Office</h3>
                <p>Nairobi, Kenya</p>
                <p>P.O. Box 12345-00100</p>
              </div>
            </div>

            <div class="info-box">
              <div class="icon">
                <span class="emoji">📞</span>
              </div>
              <div class="content">
                <h3>Call Us</h3>
                <p>+254 700 000000</p>
                <p>+254 733 000000</p>
              </div>
            </div>

            <div class="info-box">
              <div class="icon">
                <span class="emoji">📧</span>
              </div>
              <div class="content">
                <h3>Email Us</h3>
                <p>info@sustainabletourism.com</p>
                <p>bookings@sustainabletourism.com</p>
              </div>
            </div>

            <div class="info-box">
              <div class="icon">
                <span class="emoji">⏰</span>
              </div>
              <div class="content">
                <h3>Working Hours</h3>
                <p>Monday - Friday: 8:00 - 17:00</p>
                <p>Saturday: 9:00 - 14:00</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="map-section">
      <div class="map-container">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8148508!2d36.82115991475399!3d-1.2864505359795754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d0f8a9a8b9%3A0x8a1b9a3b9a1b9a3b9!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2ske!4v1234567890123!5m2!1sen!2ske" 
          width="100%" 
          height="450" 
          style="border:0;" 
          allowfullscreen="" 
          loading="lazy">
        </iframe>
      </div>
    </section>
    <!-- Modern Footer -->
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
            <a href="#" class="social-icon" aria-label="Twitter">
              <i class="fab fa-twitter"></i>
            </a>
            <a href="#" class="social-icon" aria-label="YouTube">
              <i class="fab fa-youtube"></i>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="footer-section">
          <h4 class="footer-heading">Quick Links</h4>
          <ul class="footer-links">
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/about">About Us</router-link></li>
            <li><router-link to="/destinations">Destinations</router-link></li>
            <li><router-link to="/tours">Tours</router-link></li>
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
            <button type="submit" class="newsletter-button">Subscribe</button>
          </form>
        </div>
      </div>

      <!-- Copyright -->
      <div class="footer-bottom">
        <div class="container">
          <p>&copy; {{ new Date().getFullYear() }} Sustainable Tourism. All rights reserved.</p>
          <div class="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'ContactView',
  data() {
    return {
      formData: {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      }
    }
  },
  methods: {
    submitForm() {
      // Handle form submission
      console.log('Form submitted:', this.formData);
      // Add your form submission logic here
      alert('Thank you for your message! We will get back to you soon.');
      this.resetForm();
    },
    resetForm() {
      this.formData = {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      };
    }
  }
}
</script>

<style scoped>
/* Base Styles */
:root {
  --primary-color: #4CAF50;
  --primary-dark: #45a049;
  --text-color: #333;
  --light-gray: #f5f5f5;
  --border-color: #e0e0e0;
  --white: #ffffff;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Page Header */
.page-header {
  background: var(--primary-color);
  color: white;
  text-align: center;
  padding: 80px 20px;
  margin-bottom: 40px;
}

.page-header h1 {
  font-size: 2.8rem;
  margin-bottom: 15px;
  font-weight: 700;
  color: white;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.2);
}

.page-header p {
  font-size: 1.2rem;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
}

/* Contact Section */
.contact-section {
  padding: 80px 0;
  background-color: #f9f9f9;
}

.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-top: 40px;
}

.contact-form {
  background: var(--white);
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.05);
  border: 1px solid #e0e6ed;
}

.contact-form h2 {
  color: var(--text-color);
  margin-bottom: 15px;
  font-size: 2rem;
  font-weight: 600;
}

.contact-form p {
  color: #666;
  margin-bottom: 30px;
  line-height: 1.6;
}

/* Form Styles */
.form-group {
  margin-bottom: 20px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 15px;
  border: 1px solid var(--border-color);
  border-radius: 5px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--primary-color);
  outline: none;
  box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.2);
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-btn {
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 5px;
  cursor: pointer;
  width: 100%;
  transition: background-color 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.submit-btn:hover {
  background-color: var(--primary-dark);
}

/* Contact Info */
.contact-info {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.info-box {
  display: flex;
  align-items: flex-start;
  background: #fff;
  padding: 25px;
  border-radius: 10px;
  transition: all 0.3s ease;
  border: 1px solid #e0e6ed;
}

.info-box:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  border-color: var(--primary-color);
}

.info-box .icon {
  background: #f0f7f0;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
  flex-shrink: 0;
  color: var(--primary-color);
  font-size: 1.5rem;
}

.emoji {
  font-size: 1.5rem;
  line-height: 1;
}

.info-box h3 {
  color: var(--text-color);
  margin-bottom: 8px;
  font-size: 1.2rem;
}

.info-box p {
  color: #666;
  margin: 5px 0;
  line-height: 1.5;
  font-size: 0.95rem;
}

/* Map Section */
.map-section {
  width: 100%;
  margin: 60px 0 0 0;
  background-color: #f9f9f9;
  padding: 60px 0;
}

/* Modern Footer Styles */
.modern-footer {
  background-color: #0a192f;
  color: #fff;
  padding: 70px 0 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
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
  color: #4CAF50;
  margin-bottom: 15px;
}

.footer-tagline {
  color: #a8b2d1;
  line-height: 1.6;
  margin-bottom: 20px;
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
}

.social-icon:hover {
  background: #4CAF50;
  transform: translateY(-3px);
}

.footer-heading {
  color: #fff;
  font-size: 18px;
  margin-bottom: 20px;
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
  margin-bottom: 10px;
}

.footer-links a {
  color: #a8b2d1;
  text-decoration: none;
  transition: all 0.3s ease;
  display: block;
}

.footer-links a:hover {
  color: #4CAF50;
  padding-left: 5px;
}

.contact-info p {
  color: #a8b2d1;
  margin-bottom: 15px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.contact-info i {
  color: #4CAF50;
  margin-top: 5px;
}

.newsletter-form {
  margin-top: 20px;
  display: flex;
  gap: 10px;
}

.newsletter-form input {
  flex: 1;
  padding: 10px 15px;
  border: 1px solid #2d3b57;
  background: #0f2747;
  color: #fff;
  border-radius: 4px;
  outline: none;
}

.newsletter-form input::placeholder {
  color: #a8b2d1;
}

.newsletter-button {
  background: #4CAF50;
  color: white;
  border: none;
  padding: 0 20px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.newsletter-button:hover {
  background: #3e8e41;
}

.footer-bottom {
  background: #081225;
  padding: 20px 0;
  margin-top: 50px;
}

.footer-bottom .container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.footer-bottom p {
  margin: 0;
  color: #a8b2d1;
  font-size: 14px;
}

.legal-links {
  display: flex;
  gap: 20px;
}

.legal-links a {
  color: #a8b2d1;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s ease;
}

.legal-links a:hover {
  color: #4CAF50;
}

@media (max-width: 768px) {
  .footer-container {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .footer-bottom .container {
    flex-direction: column;
    text-align: center;
  }
  
  .legal-links {
    margin-top: 15px;
  }
}

.map-container {
  width: 100%;
  height: 450px;
}

.map-container iframe {
  width: 100%;
  height: 100%;
  border: none;
}

/* Responsive Design */
@media (max-width: 992px) {
  .contact-wrapper {
    grid-template-columns: 1fr;
  }
  
  .hero-content h1 {
    font-size: 2.8rem;
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2.2rem;
  }
  
  .page-header p {
    font-size: 1rem;
  }
  
  .contact-form {
    padding: 25px;
  }
  
  .info-box {
    padding: 20px;
  }
  
  .footer-content {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .page-header h1 {
    font-size: 1.8rem;
  }
  
  .contact-form h2 {
    font-size: 1.5rem;
  }
  
  .info-box {
    flex-direction: column;
    text-align: center;
  }
  
  .info-box .icon {
    margin: 0 auto 15px;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
  }
}
</style>
