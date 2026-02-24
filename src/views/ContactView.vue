<template>
  <div class="contact-page">
    <!-- Page Header -->
    <section class="page-header">
      <div class="container">
        <h1 class="page-title">Liên Hệ</h1>
        <p class="page-subtitle">Kết nối với DCINE - Chia sẻ ý kiến và nhận hỗ trợ</p>
      </div>
    </section>

    <!-- Contact Content -->
    <section class="contact-content">
      <div class="container">
        <div class="contact-grid">
          <!-- Contact Info -->
          <div class="contact-info-section">
            <h2 class="section-heading">Thông Tin Liên Hệ</h2>
            
            <div class="contact-card">
              <div class="contact-item">
                <div class="contact-icon">
                  <i class="fas fa-map-marker-alt"></i>
                </div>
                <div class="contact-details">
                  <h4>Địa chỉ</h4>
                  <p>Tầng 3, Tòa nhà Vincom Center, 72 Đường Thái Hà, Phường Trung Liệt, Quận Đống Đa, Hà Nội</p>
                </div>
              </div>
              
              <div class="contact-item">
                <div class="contact-icon">
                  <i class="fas fa-phone-alt"></i>
                </div>
                <div class="contact-details">
                  <h4>Hotline</h4>
                  <p>1900 0000</p>
                  <p class="note">Miễn phí cuộc gọi (8:00 - 22:00)</p>
                </div>
              </div>
              
              <div class="contact-item">
                <div class="contact-icon">
                  <i class="fas fa-envelope"></i>
                </div>
                <div class="contact-details">
                  <h4>Email</h4>
                  <p>support@dcine.vn</p>
                  <p class="note">Phản hồi trong 24h</p>
                </div>
              </div>
              
              <div class="contact-item">
                <div class="contact-icon">
                  <i class="fas fa-clock"></i>
                </div>
                <div class="contact-details">
                  <h4>Giờ mở cửa</h4>
                  <p>Thứ 2 - Chủ Nhật: 8:00 - 24:00</p>
                </div>
              </div>
            </div>
            
            <!-- Social Links -->
            <div class="social-section">
              <h3>Kết nối với chúng tôi</h3>
              <div class="social-links">
                <a href="#" class="social-link facebook">
                  <i class="fab fa-facebook-f"></i>
                </a>
                <a href="#" class="social-link youtube">
                  <i class="fab fa-youtube"></i>
                </a>
                <a href="#" class="social-link instagram">
                  <i class="fab fa-instagram"></i>
                </a>
                <a href="#" class="social-link tiktok">
                  <i class="fab fa-tiktok"></i>
                </a>
                <a href="#" class="social-link zalo">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Zalo_Logo.svg/1200px-Zalo_Logo.svg.png" alt="Zalo">
                </a>
              </div>
            </div>
          </div>
          
          <!-- Contact Form -->
          <div class="contact-form-section">
            <h2 class="section-heading">Gửi Tin Nhắn</h2>
            
            <form class="contact-form" @submit.prevent="submitForm">
              <div class="form-group">
                <label for="name">Họ và tên <span class="required">*</span></label>
                <input 
                  type="text" 
                  id="name" 
                  v-model="formData.name"
                  placeholder="Nhập họ và tên của bạn"
                  required
                >
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="email">Email <span class="required">*</span></label>
                  <input 
                    type="email" 
                    id="email" 
                    v-model="formData.email"
                    placeholder="email@example.com"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label for="phone">Số điện thoại</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    v-model="formData.phone"
                    placeholder="09x xxx xxxx"
                  >
                </div>
              </div>
              
              <div class="form-group">
                <label for="subject">Chủ đề <span class="required">*</span></label>
                <select id="subject" v-model="formData.subject" required>
                  <option value="">Chọn chủ đề</option>
                  <option value="support">Hỗ trợ đặt vé</option>
                  <option value="feedback">Góp ý dịch vụ</option>
                  <option value="partnership">Hợp tác kinh doanh</option>
                  <option value="career">Tuyển dụng</option>
                  <option value="other">Khác</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="message">Nội dung <span class="required">*</span></label>
                <textarea 
                  id="message" 
                  v-model="formData.message"
                  placeholder="Nhập nội dung tin nhắn..."
                  rows="6"
                  required
                ></textarea>
              </div>
              
              <button type="submit" class="btn btn-primary btn-submit">
                <i class="fas fa-paper-plane"></i> Gửi Tin Nhắn
              </button>
            </form>
          </div>
        </div>
        
        <!-- Map Section -->
        <div class="map-section">
          <h2 class="section-heading">Bản Đồ</h2>
          <div class="map-container">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.0965092845023!2d105.81604491485446!3d21.02878448592931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab9bd5cbbc79%3A0xdeb6d2fc66666b8e!2zQ8O0bmcgVHkgQ-G7lSBQaOG7pywgVMOidGFuaCwgQsOhY2ggS2hvYSBDw7RuZyBUaGFuaCBUaMOgbiwgSMOgIE7hu5lpLCBWaeG7h3gTmFt!5e0!3m2!1svi!2s!4v1645000000000!5m2!1svi!2s" 
              width="100%" 
              height="450" 
              style="border:0;" 
              allowfullscreen="" 
              loading="lazy"
            ></iframe>
          </div>
        </div>
        
        <!-- FAQ Section -->
        <div class="faq-section">
          <h2 class="section-heading">Câu Hỏi Thường Gặp</h2>
          <div class="faq-list">
            <div 
              v-for="(faq, index) in faqs" 
              :key="index" 
              class="faq-item"
              :class="{ active: activeFaq === index }"
              @click="toggleFaq(index)"
            >
              <div class="faq-question">
                <span>{{ faq.question }}</span>
                <i class="fas fa-chevron-down"></i>
              </div>
              <div class="faq-answer">
                <p>{{ faq.answer }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const formData = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const activeFaq = ref(null)

const faqs = ref([
  {
    question: "Làm thế nào để đặt vé xem phim online?",
    answer: "Bạn có thể đặt vé qua website DCINE bằng cách chọn phim, chọn suất chiếu, chọn ghế và thanh toán. Hoặc tải ứng dụng DCINE trên điện thoại để đặt vé nhanh chóng hơn."
  },
  {
    question: "Tôi có thể hủy hoặc đổi vé đã mua không?",
    answer: "Bạn có thể hủy vé và hoàn tiền trước giờ chiếu tối thiểu 2 giờ. Để đổi vé, vui lòng liên hệ hotline 1900 0000 để được hỗ trợ."
  },
  {
    question: "Các phương thức thanh toán được chấp nhận?",
    answer: "DCINE chấp nhận nhiều phương thức thanh toán bao gồm: thẻ ATM, thẻ tín dụng/ Visa/Mastercard, Momo, ZaloPay, VNPay và tiền mặt tại quầy."
  },
  {
    question: "Làm thế nào để nhận vé điện tử?",
    answer: "Sau khi thanh toán thành công, vé điện tử sẽ được gửi qua email và tin nhắn SMS. Bạn cũng có thể xem vé trong mục 'Vé của tôi' trên website hoặc ứng dụng."
  },
  {
    question: "Có được mang đồ ăn vào rạp không?",
    answer: "DCINE không cho phép mang đồ ăn và thức uống từ bên ngoài vào phòng chiếu. Bạn có thể mua đồ ăn và nước uống tại quầy snack của rạp."
  },
  {
    question: "Làm sao để trở thành đối tác của DCINE?",
    answer: "Để trở thành đối tác, bạn vui lòng gửi email hợp tác@dcine.vn với thông tin về công ty và lĩnh vực hợp tác mong muốn. Đội ngũ DCINE sẽ liên hệ trong vòng 48 giờ."
  }
])

const toggleFaq = (index) => {
  activeFaq.value = activeFaq.value === index ? null : index
}

const submitForm = () => {
  alert(`Cảm ơn ${formData.value.name}! Tin nhắn của bạn đã được gửi. Chúng tôi sẽ phản hồi sớm nhất có thể.`)
  formData.value = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  }
}
</script>

<style scoped>
.contact-page {
  padding-top: 70px;
}

/* Page Header */
.page-header {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  padding: 60px 0;
  text-align: center;
}

.page-title {
  font-size: 42px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 15px;
}

.page-subtitle {
  color: #aaa;
  font-size: 16px;
}

/* Contact Content */
.contact-content {
  padding: 60px 0;
  background: #0f0f1a;
}

.section-heading {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 25px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 50px;
  margin-bottom: 60px;
}

/* Contact Info */
.contact-info-section {
  padding-right: 20px;
}

.contact-card {
  background: #1a1a2e;
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 30px;
}

.contact-item {
  display: flex;
  gap: 20px;
  padding: 20px 0;
  border-bottom: 1px solid #2a2a3e;
}

.contact-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.contact-item:first-child {
  padding-top: 0;
}

.contact-icon {
  width: 50px;
  height: 50px;
  background: rgba(229, 9, 20, 0.1);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.contact-icon i {
  font-size: 20px;
  color: #e50914;
}

.contact-details h4 {
  font-size: 16px;
  color: #fff;
  margin-bottom: 5px;
}

.contact-details p {
  color: #aaa;
  font-size: 14px;
  margin: 0;
}

.contact-details .note {
  color: #666;
  font-size: 12px;
  margin-top: 5px;
}

/* Social Section */
.social-section h3 {
  font-size: 18px;
  color: #fff;
  margin-bottom: 20px;
}

.social-links {
  display: flex;
  gap: 15px;
}

.social-link {
  width: 50px;
  height: 50px;
  background: #1a1a2e;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  color: #fff;
  font-size: 18px;
}

.social-link:hover {
  transform: translateY(-5px);
}

.social-link.facebook:hover {
  background: #1877f2;
}

.social-link.youtube:hover {
  background: #ff0000;
}

.social-link.instagram:hover {
  background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
}

.social-link.tiktok:hover {
  background: #000;
}

.social-link.zalo {
  background: #0068ff;
}

.social-link.zalo img {
  width: 24px;
  height: 24px;
}

/* Contact Form */
.contact-form-section {
  background: #1a1a2e;
  border-radius: 12px;
  padding: 30px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  color: #fff;
  font-size: 14px;
  font-weight: 500;
}

.required {
  color: #e50914;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 14px 18px;
  background: #0f0f1a;
  border: 1px solid #333;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #e50914;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #666;
}

.form-group select {
  cursor: pointer;
}

.form-group select option {
  background: #0f0f1a;
  color: #fff;
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.btn-submit {
  align-self: flex-start;
  padding: 15px 40px;
  font-size: 15px;
}

/* Map Section */
.map-section {
  margin-bottom: 60px;
}

.map-container {
  border-radius: 12px;
  overflow: hidden;
}

/* FAQ Section */
.faq-section {
  max-width: 800px;
  margin: 0 auto;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.faq-item {
  background: #1a1a2e;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.faq-item:hover {
  box-shadow: 0 5px 20px rgba(229, 9, 20, 0.1);
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 25px;
  color: #fff;
  font-weight: 500;
}

.faq-question i {
  color: #e50914;
  transition: transform 0.3s;
}

.faq-item.active .faq-question i {
  transform: rotate(180deg);
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.faq-item.active .faq-answer {
  max-height: 200px;
}

.faq-answer p {
  padding: 0 25px 20px;
  color: #aaa;
  font-size: 14px;
  line-height: 1.7;
}

/* Responsive */
@media (max-width: 992px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
  
  .contact-info-section {
    padding-right: 0;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 32px;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .btn-submit {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .contact-item {
    flex-direction: column;
    text-align: center;
  }
  
  .contact-icon {
    margin: 0 auto;
  }
  
  .social-links {
    justify-content: center;
    flex-wrap: wrap;
  }
}
</style>
