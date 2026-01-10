<template>
  <main class="legal-page">
    <section class="legal-header">
      <div class="container">
        <h1>Cookie Policy</h1>
        <p>Last Updated: {{ new Date().toLocaleDateString() }}</p>
      </div>
    </section>

    <section class="legal-content">
      <div class="container">
        <div class="legal-section">
          <h2>1. What Are Cookies</h2>
          <p>Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and to provide information to the website owners.</p>
        </div>

        <div class="legal-section">
          <h2>2. How We Use Cookies</h2>
          <p>We use cookies for several purposes, including:</p>
          <ul>
            <li><strong>Essential Cookies:</strong> Necessary for the website to function properly</li>
            <li><strong>Performance Cookies:</strong> Help us understand how visitors interact with our website</li>
            <li><strong>Functionality Cookies:</strong> Enable enhanced functionality and personalization</li>
            <li><strong>Targeting/Advertising Cookies:</strong> Used to deliver relevant ads and measure ad performance</li>
          </ul>
        </div>

        <div class="legal-section">
          <h2>3. Third-Party Cookies</h2>
          <p>We may also use various third-party cookies to report usage statistics of the website, deliver advertisements, and track the performance of our marketing campaigns. These may include:</p>
          <ul>
            <li>Google Analytics</li>
            <li>Facebook Pixel</li>
            <li>Other advertising networks</li>
          </ul>
        </div>

        <div class="legal-section">
          <h2>4. Managing Your Cookie Preferences</h2>
          <p>You can control and/or delete cookies as you wish. You can delete all cookies that are already on your computer and you can set most browsers to prevent them from being placed. However, if you do this, you may have to manually adjust some preferences every time you visit a site and some services and functionalities may not work.</p>
          <p>To find out more about cookies, including how to see what cookies have been set and how to manage and delete them, visit <a href="https://www.aboutcookies.org" target="_blank" rel="noopener">www.aboutcookies.org</a> or <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener">www.allaboutcookies.org</a>.</p>
        </div>

        <div class="legal-section">
          <h2>5. Changes to This Policy</h2>
          <p>We may update this Cookie Policy from time to time. We will notify you of any changes by posting the new Cookie Policy on this page and updating the "Last Updated" date at the top of this policy.</p>
        </div>

        <div class="legal-section">
          <h2>6. Contact Us</h2>
          <p>If you have any questions about our use of cookies, please contact us at:</p>
          <p>Email: privacy@sustainabletourism.com<br>
          Phone: +254 700 000000<br>
          Address: P.O. Box 12345, Nairobi, Kenya</p>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  name: 'CookiePolicy',
  mounted() {
    window.scrollTo(0, 0);
  }
}
</script>

<style scoped>
.legal-page {
  padding: 0;
  margin: 0;
  font-family: 'Poppins', sans-serif;
  line-height: 1.6;
  color: #333;
  background: white;
}

.legal-header {
  background: linear-gradient(135deg, #4CAF50 0%, #2196F3 100%);
  color: white;
  padding: 80px 0 50px;
  text-align: center;
  margin-bottom: 40px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.legal-header h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
}

.legal-header p {
  font-size: 1.1rem;
  opacity: 0.9;
}

.legal-content {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
}

.legal-section {
  margin-bottom: 40px;
}

.legal-section h2 {
  color: #2c3e50;
  margin: 40px 0 20px;
  font-size: 1.8rem;
  position: relative;
  padding-bottom: 12px;
  font-weight: 600;
}

.legal-section h2::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #4CAF50, #2196F3);
  border-radius: 2px;
}

.legal-section p {
  margin-bottom: 20px;
  font-size: 1.1rem;
  line-height: 1.8;
  color: #2d3748;
}

.legal-section ul {
  margin: 15px 0 15px 20px;
}

.legal-section li {
  margin-bottom: 8px;
  line-height: 1.6;
}

.legal-section a {
  color: #4CAF50;
  text-decoration: none;
  font-weight: 500;
}

.legal-section a:hover {
  text-decoration: underline;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

@media (max-width: 768px) {
  .legal-header {
    padding: 60px 20px 40px;
    margin-bottom: 20px;
  }
  
  .legal-header h1 {
    font-size: 2rem;
  }
  
  .legal-content {
    padding: 20px 15px 40px;
  }
  
  .legal-section h2 {
    font-size: 1.6rem;
    margin: 35px 0 15px;
  }
  
  .legal-section p {
    font-size: 1rem;
    line-height: 1.7;
  }
}
</style>
