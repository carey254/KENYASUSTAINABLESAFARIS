<template>
  <main class="legal-page">
    <section class="legal-header">
      <div class="container">
        <h1>Terms of Use</h1>
        <p>Last Updated: {{ new Date().toLocaleDateString() }}</p>
      </div>
    </section>

    <section class="legal-content">
      <div class="container">
        <div class="legal-section">
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using the Sustainable Tourism Kenya website (the "Site"), you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our Site.</p>
        </div>

        <div class="legal-section">
          <h2>2. Use of the Site</h2>
          <p>You agree to use the Site only for lawful purposes and in accordance with these Terms of Use. You agree not to use the Site:</p>
          <ul>
            <li>In any way that violates any applicable law or regulation</li>
            <li>To engage in any fraudulent or deceptive activities</li>
            <li>To transmit any viruses or other harmful computer code</li>
            <li>To collect or track personal information of others</li>
          </ul>
        </div>

        <div class="legal-section">
          <h2>3. Bookings and Payments</h2>
          <p>All bookings made through our Site are subject to availability and our acceptance. We reserve the right to refuse any booking in our sole discretion. Prices are subject to change without notice.</p>
          <p>A deposit is required to secure your booking, with the balance due prior to the commencement of your tour. Please refer to our Booking Terms and Conditions for detailed payment and cancellation policies.</p>
        </div>

        <div class="legal-section">
          <h2>4. Intellectual Property</h2>
          <p>The content, organization, graphics, design, and other matters related to the Site are protected under applicable copyrights, trademarks, and other proprietary rights. You may not copy, reproduce, distribute, or create derivative works from any content on this Site without our express written permission.</p>
        </div>

        <div class="legal-section">
          <h2>5. Limitation of Liability</h2>
          <p>To the maximum extent permitted by law, Sustainable Tourism Kenya shall not be liable for any direct, indirect, incidental, special, consequential, or exemplary damages, including but not limited to damages for loss of profits, goodwill, use, data, or other intangible losses resulting from:</p>
          <ul>
            <li>Your use or inability to use the Site</li>
            <li>Unauthorized access to or alteration of your transmissions or data</li>
            <li>Statements or conduct of any third party on the Site</li>
            <li>Any other matter relating to the Site</li>
          </ul>
        </div>

        <div class="legal-section">
          <h2>6. Indemnification</h2>
          <p>You agree to indemnify and hold Sustainable Tourism Kenya, its officers, directors, employees, and agents harmless from any claims, liabilities, damages, losses, and expenses, including reasonable attorneys' fees, arising out of or in any way connected with your access to or use of the Site or your violation of these Terms of Use.</p>
        </div>

        <div class="legal-section">
          <h2>7. Governing Law</h2>
          <p>These Terms of Use shall be governed by and construed in accordance with the laws of Kenya. Any disputes arising under or in connection with these terms shall be subject to the exclusive jurisdiction of the Kenyan courts.</p>
        </div>

        <div class="legal-section">
          <h2>8. Changes to Terms</h2>
          <p>We reserve the right to modify these Terms of Use at any time. We will post any changes on this page and update the "Last Updated" date at the top of these Terms of Use. Your continued use of the Site after any such changes constitutes your acceptance of the new Terms of Use.</p>
        </div>

        <div class="legal-section">
          <h2>9. Contact Information</h2>
          <p>If you have any questions about these Terms of Use, please contact us at:</p>
          <p>Email: legal@sustainabletourism.com<br>
          Phone: +254 700 000000<br>
          Address: P.O. Box 12345, Nairobi, Kenya</p>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  name: 'TermsOfUse',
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
