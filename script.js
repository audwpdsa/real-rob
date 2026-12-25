@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Montserrat:wght@700;800;900&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Inter', Arial, sans-serif;
}

body {
  background: #050506;
  color: #fff;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

/* Navbar */
.navbar {
  position: relative;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #191b1f;
  height: 60px;
  padding: 0 24px;
  border-bottom: 1px solid #24262a;
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 26px;
}

.roblox-wordmark {
  display: flex;
  align-items: center;
}

.nav-links {
  display: flex;
  gap: 26px;
}

.nav-links a {
  color: #fff;
  text-decoration: none;
  font-size: 14px;
  font-weight: 800;
}

.nav-links a:hover {
  opacity: 0.85;
}

.nav-search {
  display: flex;
  align-items: center;
  background: #2d2f33;
  border: 1px solid #45484e;
  border-radius: 8px;
  padding: 6px 12px;
  width: 360px;
  gap: 8px;
}

.nav-search input {
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  width: 100%;
  font-size: 14px;
}

.nav-search input::placeholder {
  color: #b7bcc4;
}

.signup-btn {
  background: #335fff;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 9px 20px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.signup-btn:hover {
  background: #2a4fe0;
}

/* Background Collage */
.background-collage {
  position: fixed;
  inset: 60px 0 0 0;
  background: url('bg.webp') center/cover no-repeat;
  z-index: 1;
}

.background-collage::after {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
}

/* Login Modal Wrapper */
.login-wrapper {
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: calc(100vh - 60px);
  padding-top: 40px;
}

.login-modal {
  background: #232527;
  width: 540px;
  padding: 34px 40px 32px;
  border-radius: 12px;
  box-shadow: 0 14px 48px rgba(0, 0, 0, 0.72);
  text-align: center;
}

.login-modal h1 {
  font-family: 'Montserrat', 'Inter', Arial, sans-serif;
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 24px;
  letter-spacing: -0.5px;
}

.login-modal input {
  width: 100%;
  padding: 14px 16px;
  margin-bottom: 16px;
  background: #393c40;
  border: 1px solid #4c5056;
  border-radius: 10px;
  color: #fff;
  font-size: 15px;
}

.login-modal input::placeholder {
  color: #c5c9cf;
}

.login-modal input:focus {
  outline: none;
  border-color: #c8ccd0;
}

.login-submit {
  width: 100%;
  padding: 14px;
  background: #393c40;
  border: 1px solid #c8ccd0;
  border-radius: 10px;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 24px;
}

.login-submit:hover {
  background: #43464b;
}

.forgot-link {
  display: block;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  text-decoration: none;
  margin-bottom: 28px;
}

.forgot-link:hover {
  text-decoration: underline;
}

.divider {
  height: 1px;
  background: #3b3e42;
  margin: 0 0 24px;
}

.secondary-btn {
  width: 100%;
  padding: 14px;
  background: #393c40;
  border: none;
  border-radius: 10px;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  margin-bottom: 12px;
}

.secondary-btn:hover {
  background: #44474c;
}

.bottom-text {
  margin-top: 20px;
  font-size: 15px;
  color: #e6e6e6;
  font-weight: 500;
}

.bottom-text a {
  color: #fff;
  text-decoration: none;
  font-weight: 800;
}

.bottom-text a:hover {
  text-decoration: underline;
}

/* Responsive */
@media (max-width: 900px) {
  .nav-search {
    width: 200px;
  }
  .login-modal {
    width: 90%;
    max-width: 460px;
  }
}

@media (max-width: 640px) {
  .nav-links,
  .nav-search {
    display: none;
  }
  .login-modal {
    padding: 26px 22px 24px;
  }
  .login-modal h1 {
    font-size: 26px;
  }
}