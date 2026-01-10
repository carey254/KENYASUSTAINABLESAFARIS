<template>
  <main class="legal-page">
    <section class="legal-header">
      <div class="container">
        <h1>Privacy Policy</h1>
        <p>Last Updated: {{ new Date().toLocaleDateString() }}</p>
      </div>
    </section>

    <section class="legal-content">
      <div class="container">
        <div class="legal-section">
          <h2>1. Introduction</h2>
          <p>Welcome to Sustainable Tourism Kenya. We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.</p>
        </div>

        <div class="legal-section">
          <h2>2. Information We Collect</h2>
          <p>We collect personal information that you voluntarily provide to us when you register on our website, express an interest in obtaining information about us or our products and services, or otherwise when you contact us. The personal information we collect may include:</p>
          <ul>
            <li>Name and contact details (email, phone number, address)</li>
            <li>Payment and billing information</li>
            <li>Travel preferences and special requirements</li>
            <li>Communication preferences</li>
          </ul>
        </div>

        <div class="legal-section">
          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide and maintain our services</li>
            <li>Process your bookings and send related information</li>
            <li>Communicate with you about our services and promotions</li>
            <li>Improve our website and services</li>
            <li>Comply with legal obligations</li>
          </ul>
        </div>

        <div class="legal-section">
          <h2>4. Data Security</h2>
          <p>We implement appropriate technical and organizational measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.</p>
        </div>

        <div class="legal-section">
          <h2>5. Your Privacy Rights</h2>
          <p>Depending on your location, you may have certain rights regarding your personal information, including:</p>
          <ul>
            <li>Access to your personal information</li>
            <li>Correction of your personal information</li>
            <li>Deletion of your personal information</li>
            <li>Restriction of processing</li>
            <li>Data portability</li>
            <li>Withdrawal of consent</li>
          </ul>
        </div>

        <div class="legal-section">
          <h2>6. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at:</p>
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
  name: 'PrivacyPolicy',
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
