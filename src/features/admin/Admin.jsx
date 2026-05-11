import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import { apiCall, BACKEND_BASE } from '../../services/api';
import './Style.css';

const defaultProviders = {
  google: true,
  github: true
};

function FormFeedback({ feedback }) {
  if (!feedback?.message) return null;

  const isSuccess = feedback.type === 'success';
  return (
    <div
      className={`feedback-banner ${isSuccess ? 'feedback-success' : 'feedback-error'}`}
      role={isSuccess ? 'status' : 'alert'}
    >
      <span className="feedback-icon">
        {isSuccess ? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 4V8M8 12H8.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2"/>
          </svg>
        )}
      </span>
      {feedback.message}
    </div>
  );
}

function SocialButtons({ providers, onGoogleLogin, onGithubLogin }) {
  return (
    <div className="social-buttons">
      <button
        type="button"
        className={`social-btn ${!providers.google ? 'disabled' : ''}`}
        onClick={onGoogleLogin}
        aria-disabled={!providers.google}
        aria-label={providers.google ? 'Sign in with Google' : 'Google sign-in unavailable'}
      >
        <FaGoogle aria-hidden="true" />
        <span>Google</span>
      </button>

      <button
        type="button"
        className={`social-btn ${!providers.github ? 'disabled' : ''}`}
        onClick={onGithubLogin}
        aria-disabled={!providers.github}
        aria-label={providers.github ? 'Sign in with GitHub' : 'GitHub sign-in unavailable'}
      >
        <FaGithub aria-hidden="true" />
        <span>GitHub</span>
      </button>
    </div>
  );
}

export default function Admin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [providers, setProviders] = useState(defaultProviders);
  const [checkingSession, setCheckingSession] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '' });

  const [loginLoading, setLoginLoading] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [loginFeedback, setLoginFeedback] = useState({ type: '', message: '' });
  const [registerFeedback, setRegisterFeedback] = useState({ type: '', message: '' });

  // Detect system dark mode preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(mediaQuery.matches);
    
    const handler = (e) => setIsDark(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    document.body.classList.add('admin-auth-redesigned');
    if (isDark) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');
    
    return () => {
      document.body.classList.remove('admin-auth-redesigned', 'dark-mode');
    };
  }, [isDark]);

  useEffect(() => {
    setIsRegistering(location.pathname === '/register');
  }, [location.pathname]);

  useEffect(() => {
    let mounted = true;

    const bootstrap = async () => {
      const [authResult, providerResult] = await Promise.allSettled([
        apiCall('/auth/status'),
        apiCall('/auth/providers')
      ]);

      if (!mounted) return;

      if (providerResult.status === 'fulfilled') {
        setProviders({
          google: Boolean(providerResult.value?.google),
          github: Boolean(providerResult.value?.github)
        });
      }

      if (
        authResult.status === 'fulfilled' &&
        authResult.value?.logged &&
        authResult.value?.email
      ) {
        localStorage.setItem('adminEmail', authResult.value.email);
        navigate('/dashboard', { replace: true });
        return;
      }

      localStorage.removeItem('adminEmail');
      setCheckingSession(false);
    };

    bootstrap().catch(() => {
      if (!mounted) return;
      localStorage.removeItem('adminEmail');
      setCheckingSession(false);
    });

    return () => { mounted = false; };
  }, [navigate]);

  const openLoginView = () => {
    setIsRegistering(false);
    navigate('/admin', { replace: true });
  };

  const openRegisterView = () => {
    setIsRegistering(true);
    navigate('/register', { replace: true });
  };

  const handleProviderLogin = (provider) => {
    const available = provider === 'google' ? providers.google : providers.github;
    if (!available) {
      setLoginFeedback({
        type: 'error',
        message: `${provider === 'google' ? 'Google' : 'GitHub'} sign-in is not configured.`
      });
      return;
    }
    setLoginFeedback({ type: '', message: '' });
    setRegisterFeedback({ type: '', message: '' });
    window.location.href = `${BACKEND_BASE}/api/auth/${provider}`;
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm(prev => ({ ...prev, [name]: value }));
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const normalizedEmail = loginForm.email.trim();
    if (!normalizedEmail || !loginForm.password) {
      setLoginFeedback({ type: 'error', message: 'Email and password required.' });
      return;
    }
    setLoginLoading(true);
    setLoginFeedback({ type: '', message: '' });

    try {
      await apiCall('/auth/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email: normalizedEmail, password: loginForm.password })
      });
      localStorage.setItem('adminEmail', normalizedEmail);
      navigate('/dashboard');
    } catch (err) {
      localStorage.removeItem('adminEmail');
      setLoginFeedback({ type: 'error', message: err?.message || 'Unable to sign in right now.' });
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const payload = {
      name: registerForm.name.trim(),
      email: registerForm.email.trim(),
      password: registerForm.password
    };
    if (!payload.name || !payload.email || !payload.password) {
      setRegisterFeedback({ type: 'error', message: 'Name, email, and password required.' });
      return;
    }
    setRegisterLoading(true);
    setRegisterFeedback({ type: '', message: '' });

    try {
      const data = await apiCall('/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      setRegisterForm({ name: '', email: '', password: '' });
      setLoginForm(prev => ({ ...prev, email: payload.email }));
      const message = data?.message || 'Registration submitted. Await admin approval.';
      setRegisterFeedback({ type: 'success', message });
      setLoginFeedback({ type: 'success', message });
      openLoginView();
    } catch (err) {
      setRegisterFeedback({ type: 'error', message: err?.message || 'Failed to submit registration.' });
    } finally {
      setRegisterLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="auth-page">
        <div className="loading-container">
          <div className="loader">
            <div className="loader-ring"></div>
            <div className="loader-ring"></div>
            <div className="loader-ring"></div>
          </div>
          <h2>Checking Access</h2>
          <p>Validating admin session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className={`auth-container ${isRegistering ? 'register-active' : ''}`}>
        {/* Decorative background elements */}
        <div className="auth-bg-decoration">
          <div className="bg-blob blob-1"></div>
          <div className="bg-blob blob-2"></div>
          <div className="bg-grid"></div>
        </div>

        <div className="auth-card">
          {/* Left Panel - Visual/Branding */}
          <div className="auth-visual-panel">
            <div className="visual-content">
              <div className="logo-mark">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="currentColor" fillOpacity="0.2"/>
                  <path d="M24 14V34M14 24H34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </div>
              <h2 className="visual-title">Admin Portal</h2>
              <p className="visual-subtitle">Secure dashboard access for authorized personnel</p>
              
              <div className="visual-features">
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 2L12 8H18L13 12L15 18L10 14L5 18L7 12L2 8H8L10 2Z" fill="currentColor"/>
                    </svg>
                  </div>
                  <span>Role-based access</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <rect x="3" y="8" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2"/>
                      <path d="M7 8V5C7 3.34315 8.34315 2 10 2C11.6569 2 13 3.34315 13 5V8" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <span>End-to-end encrypted</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="2"/>
                      <path d="M10 6V10L13 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <span>Real-time monitoring</span>
                </div>
              </div>
            </div>
            <div className="visual-footer">
              <span>© 2026 Admin Portal</span>
            </div>
          </div>

          {/* Right Panel - Forms */}
          <div className="auth-forms-panel">
            <div className="forms-wrapper">
              {/* Login Form */}
              <div className={`form-section ${!isRegistering ? 'form-active' : 'form-hidden'}`}>
                <div className="form-header">
                  <h1 className="form-title">Welcome back</h1>
                  <p className="form-description">Sign in to access your dashboard</p>
                </div>

                <FormFeedback feedback={loginFeedback} />

                <SocialButtons
                  providers={providers}
                  onGoogleLogin={() => handleProviderLogin('google')}
                  onGithubLogin={() => handleProviderLogin('github')}
                />

                <div className="divider">
                  <span>or continue with email</span>
                </div>

                <form onSubmit={handleLogin} className="auth-form">
                  <div className="input-group">
                    <label htmlFor="login-email">Email address</label>
                    <div className="input-wrapper">
                      <svg className="input-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M2 5H16V14C16 14.5523 15.5523 15 15 15H3C2.44772 15 2 14.5523 2 14V5Z" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M2 5L9 10L16 5" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                      <input
                        id="login-email"
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        value={loginForm.email}
                        onChange={handleLoginChange}
                        disabled={loginLoading}
                        required
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label htmlFor="login-password">Password</label>
                    <div className="input-wrapper">
                      <svg className="input-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <rect x="3" y="8" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M6 8V5C6 3.34315 7.34315 2 9 2C10.6569 2 12 3.34315 12 5V8" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                      <input
                        id="login-password"
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={loginForm.password}
                        onChange={handleLoginChange}
                        autoComplete="current-password"
                        disabled={loginLoading}
                        required
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-options">
                    <Link to="/ContactUs" className="forgot-link">
                      Forgot password?
                    </Link>
                  </div>

                  <button
                    type="submit"
                    disabled={loginLoading}
                    className="cta-button"
                  >
                    {loginLoading ? (
                      <span className="btn-loading">
                        <span className="btn-spinner"></span>
                        Signing in...
                      </span>
                    ) : (
                      'Sign In'
                    )}
                  </button>
                </form>

                <div className="form-switch">
                  <p>Don't have an account?</p>
                  <button type="button" onClick={openRegisterView} className="switch-link">
                    Create account
                  </button>
                </div>
              </div>

              {/* Register Form */}
              <div className={`form-section ${isRegistering ? 'form-active' : 'form-hidden'}`}>
                <div className="form-header">
                  <h1 className="form-title">Create account</h1>
                  <p className="form-description">Join the admin dashboard</p>
                </div>

                <FormFeedback feedback={registerFeedback} />

                <SocialButtons
                  providers={providers}
                  onGoogleLogin={() => handleProviderLogin('google')}
                  onGithubLogin={() => handleProviderLogin('github')}
                />

                <div className="divider">
                  <span>or register with email</span>
                </div>

                <form onSubmit={handleRegister} className="auth-form">
                  <div className="input-group">
                    <label htmlFor="reg-name">Full name</label>
                    <div className="input-wrapper">
                      <svg className="input-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M3 16C3 12.6863 5.68629 10 9 10C12.3137 10 15 12.6863 15 16" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                      <input
                        id="reg-name"
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={registerForm.name}
                        onChange={handleRegisterChange}
                        disabled={registerLoading}
                        required
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label htmlFor="reg-email">Email address</label>
                    <div className="input-wrapper">
                      <svg className="input-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M2 5H16V14C16 14.5523 15.5523 15 15 15H3C2.44772 15 2 14.5523 2 14V5Z" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M2 5L9 10L16 5" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                      <input
                        id="reg-email"
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        value={registerForm.email}
                        onChange={handleRegisterChange}
                        disabled={registerLoading}
                        required
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label htmlFor="reg-password">Password</label>
                    <div className="input-wrapper">
                      <svg className="input-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <rect x="3" y="8" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M6 8V5C6 3.34315 7.34315 2 9 2C10.6569 2 12 3.34315 12 5V8" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                      <input
                        id="reg-password"
                        type="password"
                        name="password"
                        placeholder="Create a strong password"
                        value={registerForm.password}
                        onChange={handleRegisterChange}
                        autoComplete="new-password"
                        disabled={registerLoading}
                        required
                        className="form-input"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={registerLoading}
                    className="cta-button cta-secondary"
                  >
                    {registerLoading ? (
                      <span className="btn-loading">
                        <span className="btn-spinner"></span>
                        Creating account...
                      </span>
                    ) : (
                      'Create Account'
                    )}
                  </button>
                </form>

                <div className="form-switch">
                  <p>Already have access?</p>
                  <button type="button" onClick={openLoginView} className="switch-link">
                    Sign in instead
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}