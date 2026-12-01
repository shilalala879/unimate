import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { authClient, AuthUser } from '../services/authClient';
import { BrandLogo } from '../components/common/BrandLogo';
import { CountryCodeSelector } from '../components/auth/CountryCodeSelector';
import { PasswordStrengthMeter, getPasswordScore } from '../components/auth/PasswordStrengthMeter';
import { OtpInput } from '../components/auth/OtpInput';
import { DevOtpBanner } from '../components/auth/DevOtpBanner';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Sun,
  Moon,
  Sparkles,
  ShieldCheck,
  KeyRound,
  Check,
  Zap,
} from 'lucide-react';

type AuthMode = 'login' | 'register' | 'forgot_password';
type RegistrationStep = 'form' | 'otp_verify';

export const AuthPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialMode = (searchParams.get('mode') as AuthMode) || 'login';

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [regStep, setRegStep] = useState<RegistrationStep>('form');
  const navigate = useNavigate();
  const { theme, toggleTheme, updateUser, addToast } = useApp();

  // Registration Form State
  const [username, setUsername] = useState('');
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);

  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [countryCode, setCountryCode] = useState('+91');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | null>(null);

  // OTP State
  const [otpValue, setOtpValue] = useState('');
  const [maskedContact, setMaskedContact] = useState<string | undefined>(undefined);
  const [devOtp, setDevOtp] = useState<string | null>(null);
  const [activeIdentifier, setActiveIdentifier] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);
  const [remainingAttempts, setRemainingAttempts] = useState(3);
  const [isLocked, setIsLocked] = useState(false);
  const [lockedMinutes, setLockedMinutes] = useState(15);

  // Login State
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [isLoginOtpStep, setIsLoginOtpStep] = useState(false);

  // Forgot Password State
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [isForgotOtpStep, setIsForgotOtpStep] = useState(false);
  const [isNewPasswordStep, setIsNewPasswordStep] = useState(false);
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // Password Visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // General Status & Loaders
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isInstantLoading, setIsInstantLoading] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [globalSuccess, setGlobalSuccess] = useState<string | null>(null);

  // Sync mode with query parameter
  useEffect(() => {
    const qMode = searchParams.get('mode');
    if (qMode === 'register' || qMode === 'login' || qMode === 'forgot_password') {
      setMode(qMode);
      setRegStep('form');
      setIsLoginOtpStep(false);
      setGlobalError(null);
    }
  }, [searchParams]);

  // Username validation debounced
  useEffect(() => {
    if (mode !== 'register' || !username) {
      setUsernameError(null);
      setUsernameAvailable(null);
      return;
    }

    const usernameRegex = /^[a-zA-Z0-9_]{4,20}$/;
    if (!usernameRegex.test(username)) {
      if (username.length < 4) {
        setUsernameError('Username must be at least 4 characters.');
      } else if (username.length > 20) {
        setUsernameError('Username cannot exceed 20 characters.');
      } else {
        setUsernameError('Only letters, numbers, and underscores are allowed.');
      }
      setUsernameAvailable(null);
      return;
    }

    setUsernameError(null);
    setIsCheckingUsername(true);
    const timer = setTimeout(async () => {
      try {
        const available = await authClient.checkUsernameAvailability(username);
        setUsernameAvailable(available);
        if (!available) {
          setUsernameError('Username is already taken.');
        }
      } catch {
        setUsernameAvailable(true);
      } finally {
        setIsCheckingUsername(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [username, mode]);

  // Email validation inline
  useEffect(() => {
    if (mode !== 'register' || !email) {
      setEmailError(null);
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      setEmailError('Please enter a valid email address.');
    } else {
      setEmailError(null);
    }
  }, [email, mode]);

  // Phone validation inline
  useEffect(() => {
    if (mode !== 'register' || !phone) {
      setPhoneError(null);
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setPhoneError('Phone number must be exactly 10 digits.');
    } else {
      setPhoneError(null);
    }
  }, [phone, mode]);

  // Password validation
  useEffect(() => {
    if (mode === 'register' && password) {
      if (getPasswordScore(password) < 5) {
        setPasswordError('Password must satisfy all 5 requirements.');
      } else {
        setPasswordError(null);
      }
    } else if (isNewPasswordStep && newPassword) {
      if (getPasswordScore(newPassword) < 5) {
        setPasswordError('Password must satisfy all 5 requirements.');
      } else {
        setPasswordError(null);
      }
    } else {
      setPasswordError(null);
    }
  }, [password, newPassword, mode, isNewPasswordStep]);

  // Confirm password validation
  useEffect(() => {
    if (mode === 'register' && confirmPassword) {
      if (confirmPassword !== password) {
        setConfirmPasswordError('Passwords do not match.');
      } else {
        setConfirmPasswordError(null);
      }
    } else if (isNewPasswordStep && confirmNewPassword) {
      if (confirmNewPassword !== newPassword) {
        setConfirmPasswordError('Passwords do not match.');
      } else {
        setConfirmPasswordError(null);
      }
    } else {
      setConfirmPasswordError(null);
    }
  }, [confirmPassword, password, confirmNewPassword, newPassword, mode, isNewPasswordStep]);

  // Validation flags
  const isRegisterFormValid =
    username.length >= 4 &&
    username.length <= 20 &&
    !usernameError &&
    usernameAvailable === true &&
    email.length > 0 &&
    !emailError &&
    phone.replace(/\D/g, '').length === 10 &&
    !phoneError &&
    getPasswordScore(password) === 5 &&
    confirmPassword === password &&
    confirmPassword.length > 0;

  const isLoginFormValid = loginIdentifier.trim().length >= 3 && loginPassword.length >= 1;

  // 1. Instant 1-Click Login ("Let anyone log in into it")
  const handleInstantLogin = async () => {
    try {
      setIsInstantLoading(true);
      setGlobalError(null);

      const res = await authClient.instantLogin();
      if (res.success && res.user) {
        handleAuthSuccess(res.user, 'Logged in instantly! Welcome to UniMate.');
      } else {
        setGlobalError('Could not sign in instantly. Please use manual login.');
      }
    } catch {
      setGlobalError('Instant login unavailable. Please log in below.');
    } finally {
      setIsInstantLoading(false);
    }
  };

  // 2. Submit Registration Form -> Send OTP
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isRegisterFormValid || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setGlobalError(null);

      const res = await authClient.register({
        username,
        email,
        phone: phone.replace(/\D/g, ''),
        countryCode,
        password,
        confirmPassword,
      });

      if (res.success && res.identifier) {
        setActiveIdentifier(res.identifier);
        setMaskedContact(res.maskedContact);
        setDevOtp(res.devOtp || null);
        setRegStep('otp_verify');
        setRemainingAttempts(3);
        setIsLocked(false);
        addToast({
          type: 'info',
          title: 'Verification Code Dispatched',
          message: '6-digit OTP code sent to your email & phone.',
        });
      } else {
        setGlobalError(res.error || 'Registration failed. Please try again.');
      }
    } catch (err: any) {
      setGlobalError(err?.message || 'An error occurred during registration.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. Verify Registration OTP
  const handleVerifyRegistrationOtp = async (code: string) => {
    if (code.length !== 6 || isSubmitting || isLocked) return;

    try {
      setIsSubmitting(true);
      setOtpError(null);

      const res = await authClient.verifyRegistrationOtp(activeIdentifier, code);
      if (res.success && res.user) {
        handleAuthSuccess(res.user, `Account verified! Welcome to UniMate, ${res.user.username}.`);
      } else {
        if (res.locked) {
          setIsLocked(true);
          setLockedMinutes(res.remainingMinutes || 15);
          setOtpError(res.error || 'Account locked for 15 minutes due to 3 failed attempts.');
        } else {
          if (typeof res.remainingAttempts === 'number') {
            setRemainingAttempts(res.remainingAttempts);
          }
          setOtpError(res.error || 'Invalid OTP code.');
        }
      }
    } catch (err: any) {
      setOtpError(err?.message || 'Verification failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 4. Submit Login
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoginFormValid || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setGlobalError(null);

      const res = await authClient.login(loginIdentifier, loginPassword);
      if (res.success) {
        if (res.requires2FA && res.identifier) {
          setActiveIdentifier(res.identifier);
          setMaskedContact(res.maskedContact);
          setDevOtp(res.devOtp || null);
          setIsLoginOtpStep(true);
          setRemainingAttempts(3);
          setIsLocked(false);
          addToast({
            type: 'info',
            title: 'Two-Factor Verification',
            message: 'A 6-digit verification code has been dispatched.',
          });
        } else if (res.user) {
          handleAuthSuccess(res.user);
        }
      } else {
        setGlobalError(res.error || 'Invalid credentials. Please verify your details.');
      }
    } catch (err: any) {
      setGlobalError(err?.message || 'An error occurred during login.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 5. Verify Login 2FA OTP
  const handleVerifyLoginOtp = async (code: string) => {
    if (code.length !== 6 || isSubmitting || isLocked) return;

    try {
      setIsSubmitting(true);
      setOtpError(null);

      const res = await authClient.verifyLoginOtp(activeIdentifier, code);
      if (res.success && res.user) {
        handleAuthSuccess(res.user, `Welcome back, ${res.user.name || res.user.username}!`);
      } else {
        if (res.locked) {
          setIsLocked(true);
          setLockedMinutes(res.remainingMinutes || 15);
          setOtpError(res.error || 'Verification locked for 15 minutes.');
        } else {
          if (typeof res.remainingAttempts === 'number') {
            setRemainingAttempts(res.remainingAttempts);
          }
          setOtpError(res.error || 'Invalid OTP code.');
        }
      }
    } catch (err: any) {
      setOtpError(err?.message || 'Verification failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 6. Submit Forgot Password
  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotIdentifier || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setGlobalError(null);

      const res = await authClient.forgotPassword(forgotIdentifier);
      if (res.success) {
        setActiveIdentifier(res.identifier || forgotIdentifier);
        setMaskedContact(res.maskedContact);
        setDevOtp(res.devOtp || null);
        setIsForgotOtpStep(true);
        setRemainingAttempts(3);
        setIsLocked(false);
        addToast({
          type: 'info',
          title: 'Recovery Dispatched',
          message: res.message || 'If an account matches, an OTP has been sent.',
        });
      }
    } catch (err: any) {
      setGlobalError(err?.message || 'An error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 7. Verify Forgot OTP
  const handleVerifyForgotOtp = async (code: string) => {
    if (code.length !== 6 || isSubmitting || isLocked) return;

    try {
      setIsSubmitting(true);
      setOtpError(null);

      const res = await authClient.verifyResetOtp(activeIdentifier, code);
      if (res.success && res.resetToken) {
        setResetToken(res.resetToken);
        setIsForgotOtpStep(false);
        setIsNewPasswordStep(true);
        addToast({
          type: 'success',
          title: 'Recovery Confirmed',
          message: 'Please set your new password.',
        });
      } else {
        setOtpError(res.error || 'Invalid OTP code.');
      }
    } catch (err: any) {
      setOtpError(err?.message || 'Verification failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 8. Submit New Password
  const handleResetPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (getPasswordScore(newPassword) < 5 || newPassword !== confirmNewPassword || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setGlobalError(null);

      const res = await authClient.resetPassword(resetToken, newPassword, confirmNewPassword);
      if (res.success) {
        setGlobalSuccess('Your password has been reset successfully! You can now log in.');
        setTimeout(() => {
          setMode('login');
          setIsNewPasswordStep(false);
          setLoginPassword('');
          setGlobalSuccess(null);
        }, 1500);
      } else {
        setGlobalError(res.error || 'Failed to update password.');
      }
    } catch (err: any) {
      setGlobalError(err?.message || 'An error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    try {
      const res = await authClient.resendOtp(activeIdentifier);
      if (res.success) {
        setDevOtp(res.devOtp || null);
        setOtpError(null);
        addToast({
          type: 'info',
          title: 'New OTP Sent',
          message: 'A fresh 6-digit code has been dispatched.',
        });
      } else {
        setOtpError(res.error || 'Could not resend OTP.');
      }
    } catch {
      setOtpError('Failed to resend OTP.');
    }
  };

  // Successful auth helper
  const handleAuthSuccess = (authUser: AuthUser, message = 'Authenticated successfully!') => {
    updateUser({
      name: authUser.name || authUser.username,
      email: authUser.email,
      rollNo: authUser.studentId || '26CS1042',
      department: authUser.department || 'Computer Science & Engineering',
      avatarBg: authUser.avatarBg || 'bg-indigo-600',
    });

    addToast({
      type: 'success',
      title: 'UniMate',
      message,
    });

    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EAE4FF] via-[#F3EEFF] to-[#E2D6FF] dark:from-[#131026] dark:via-[#1B1636] dark:to-[#15112B] text-[#202044] dark:text-slate-100 flex flex-col justify-between transition-colors relative overflow-hidden">
      {/* Subtle Ambient Purple Glows */}
      <div className="pointer-events-none fixed -top-28 -left-24 w-96 h-96 rounded-full bg-[#B9A5F5]/40 dark:bg-[#7655D9]/20 blur-3xl z-0" />
      <div className="pointer-events-none fixed bottom-0 -right-24 w-96 h-96 rounded-full bg-white/60 dark:bg-[#B9A5F5]/10 blur-3xl z-0" />

      {/* Top Navbar */}
      <header className="px-4 lg:px-8 py-4 flex items-center justify-between border-b border-[#DCD1FA]/90 dark:border-[#352A5C]/80 backdrop-blur-xl bg-white/75 dark:bg-[#191430]/80 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (window.history.state && typeof window.history.state.idx === 'number' && window.history.state.idx > 0) {
                navigate(-1);
              } else {
                navigate('/');
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold transition-colors cursor-pointer select-none active:scale-95"
            aria-label="Go back"
            title="Go back"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-semibold">Back</span>
          </button>
          <BrandLogo size="md" />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative z-10">
        <div className="w-full max-w-md space-y-4">
          {/* Simulated OTP Notification Banner (Dev Sandbox Delivery) */}
          {devOtp && (
            <DevOtpBanner
              otp={devOtp}
              target={maskedContact || 'Your email & phone'}
              onAutofill={(code) => {
                setOtpValue(code);
                if (mode === 'register' && regStep === 'otp_verify') {
                  handleVerifyRegistrationOtp(code);
                } else if (mode === 'login' && isLoginOtpStep) {
                  handleVerifyLoginOtp(code);
                } else if (mode === 'forgot_password' && isForgotOtpStep) {
                  handleVerifyForgotOtp(code);
                }
              }}
              onDismiss={() => setDevOtp(null)}
            />
          )}

          {/* Main Card */}
          <div className="bg-white/82 dark:bg-[#202044]/82 rounded-3xl border border-[#DCD1FA] dark:border-[#3A2E66] p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(118,85,217,0.2)] backdrop-blur-xl relative overflow-hidden">
            {/* Global Error Banner */}
            {globalError && (
              <div
                role="alert"
                aria-live="assertive"
                className="mb-5 p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{globalError}</span>
              </div>
            )}

            {/* Global Success Banner */}
            {globalSuccess && (
              <div
                role="status"
                aria-live="polite"
                className="mb-5 p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{globalSuccess}</span>
              </div>
            )}

            {/* Prominent Instant Access / Guest Button: "Let anyone log in into it" */}
            {!isLoginOtpStep && regStep === 'form' && !isForgotOtpStep && !isNewPasswordStep && (
              <div className="mb-5">
                <button
                  type="button"
                  onClick={handleInstantLogin}
                  disabled={isInstantLoading}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#7655D9] via-[#8868E6] to-[#6342C7] hover:from-[#6B4ACC] hover:to-[#5638B5] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-[#7655D9]/25 hover:shadow-lg transition-all cursor-pointer group"
                  title="Click to enter the app instantly with zero credentials"
                >
                  {isInstantLoading ? (
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Zap className="w-4 h-4 text-amber-300 group-hover:scale-110 transition-transform" />
                      <span>Instant 1-Click Login (Anyone Can Enter)</span>
                    </>
                  )}
                </button>
                <div className="relative flex py-3 items-center">
                  <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                  <span className="flex-shrink mx-3 text-[10px] uppercase font-bold text-slate-400">
                    Or Sign In with Credentials
                  </span>
                  <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                </div>
              </div>
            )}

            {/* Tabs for Login vs Register */}
            {mode !== 'forgot_password' && !isLoginOtpStep && regStep === 'form' && (
              <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setGlobalError(null);
                  }}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                    mode === 'login'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Student Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setRegStep('form');
                    setGlobalError(null);
                  }}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                    mode === 'register'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  New Registration
                </button>
              </div>
            )}

            {/* -------------------- FLOW A: REGISTRATION -------------------- */}
            {mode === 'register' && (
              <div>
                {regStep === 'form' ? (
                  <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-left" noValidate>
                    <div className="text-center mb-4">
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Create Your Account</h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Open registration for all students — join UniMate in seconds.
                      </p>
                    </div>

                    {/* Username */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <label htmlFor="reg-username" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Username <span className="text-rose-500">*</span>
                        </label>
                        <span className="text-[10px] text-slate-400">4-20 chars, letters, numbers, _</span>
                      </div>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          id="reg-username"
                          type="text"
                          value={username}
                          onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s/g, ''))}
                          placeholder="e.g. rohan_sen"
                          className={`w-full h-11 pl-10 pr-10 bg-slate-50 dark:bg-slate-800/80 border rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-colors ${
                            usernameError
                              ? 'border-rose-400 focus:ring-2 focus:ring-rose-500/20'
                              : usernameAvailable
                              ? 'border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                              : 'border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500/20'
                          }`}
                          required
                          autoComplete="username"
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                          {isCheckingUsername ? (
                            <div className="w-3.5 h-3.5 border-2 border-indigo-400/40 border-t-indigo-600 rounded-full animate-spin" />
                          ) : usernameAvailable ? (
                            <Check className="w-4 h-4 text-emerald-500" />
                          ) : usernameError ? (
                            <AlertCircle className="w-4 h-4 text-rose-500" />
                          ) : null}
                        </div>
                      </div>
                      {usernameError && (
                        <p role="alert" className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                          {usernameError}
                        </p>
                      )}
                      {usernameAvailable && (
                        <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                          ✓ Username is available.
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label htmlFor="reg-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Mail className="w-4 h-4" />
                        </div>
                        <input
                          id="reg-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value.trim())}
                          placeholder="e.g. rohan@gmail.com"
                          className={`w-full h-11 pl-10 pr-10 bg-slate-50 dark:bg-slate-800/80 border rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-colors ${
                            emailError
                              ? 'border-rose-400 focus:ring-2 focus:ring-rose-500/20'
                              : email && !emailError
                              ? 'border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                              : 'border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500/20'
                          }`}
                          required
                          autoComplete="email"
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                          {email && !emailError && <Check className="w-4 h-4 text-emerald-500" />}
                          {emailError && <AlertCircle className="w-4 h-4 text-rose-500" />}
                        </div>
                      </div>
                      {emailError && (
                        <p role="alert" className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                          {emailError}
                        </p>
                      )}
                    </div>

                    {/* Phone with Country Code */}
                    <div className="space-y-1">
                      <label htmlFor="reg-phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="flex rounded-xl">
                        <CountryCodeSelector value={countryCode} onChange={(c) => setCountryCode(c)} />
                        <div className="relative flex-1">
                          <input
                            id="reg-phone"
                            type="tel"
                            maxLength={10}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                            placeholder="10-digit number"
                            className={`w-full h-11 px-3.5 border border-l-0 rounded-r-xl bg-slate-50 dark:bg-slate-800/80 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-colors ${
                              phoneError
                                ? 'border-rose-400 focus:ring-2 focus:ring-rose-500/20'
                                : phone.length === 10
                                ? 'border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                                : 'border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500/20'
                            }`}
                            required
                            autoComplete="tel"
                          />
                          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                            {phone.length === 10 && <Check className="w-4 h-4 text-emerald-500" />}
                            {phoneError && <AlertCircle className="w-4 h-4 text-rose-500" />}
                          </div>
                        </div>
                      </div>
                      {phoneError && (
                        <p role="alert" className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                          {phoneError}
                        </p>
                      )}
                    </div>

                    {/* Password */}
                    <div className="space-y-1">
                      <label htmlFor="reg-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Password <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Lock className="w-4 h-4" />
                        </div>
                        <input
                          id="reg-password"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Min 8 chars, Aa, 1, !@#"
                          className="w-full h-11 pl-10 pr-10 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
                          required
                          autoComplete="new-password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <PasswordStrengthMeter password={password} showCriteria={true} />
                    </div>

                    {/* Confirm Password */}
                    <div className="space-y-1 pt-1">
                      <label htmlFor="reg-confirm-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Confirm Password <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Lock className="w-4 h-4" />
                        </div>
                        <input
                          id="reg-confirm-password"
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter your password"
                          className="w-full h-11 pl-10 pr-10 bg-slate-50 dark:bg-slate-800/80 border rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
                          required
                          autoComplete="new-password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 cursor-pointer"
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {confirmPasswordError && (
                        <p role="alert" className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                          {confirmPasswordError}
                        </p>
                      )}
                      {confirmPassword && !confirmPasswordError && (
                        <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                          ✓ Passwords match.
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={!isRegisterFormValid || isSubmitting}
                      className="w-full h-11 mt-3 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Submit & Send Verification OTP</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <OtpInput
                      value={otpValue}
                      onChange={(v) => {
                        setOtpValue(v);
                        if (otpError) setOtpError(null);
                      }}
                      onComplete={(v) => handleVerifyRegistrationOtp(v)}
                      onResend={handleResendOtp}
                      maskedTarget={maskedContact}
                      title="Verify Your Contact"
                      subtitle="Enter the 6-digit code sent to your registered email and phone."
                      remainingAttempts={remainingAttempts}
                      isLocked={isLocked}
                      lockedMinutes={lockedMinutes}
                      error={otpError}
                      disabled={isSubmitting}
                    />

                    <button
                      type="button"
                      onClick={() => handleVerifyRegistrationOtp(otpValue)}
                      disabled={otpValue.length !== 6 || isSubmitting || isLocked}
                      className="w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <ShieldCheck className="w-4 h-4" />
                          <span>Verify & Create Account</span>
                        </>
                      )}
                    </button>

                    <div className="text-center pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setRegStep('form');
                          setOtpValue('');
                          setOtpError(null);
                        }}
                        className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white font-semibold cursor-pointer"
                      >
                        ← Back to edit credentials
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* -------------------- FLOW B: LOGIN -------------------- */}
            {mode === 'login' && (
              <div>
                {!isLoginOtpStep ? (
                  <form onSubmit={handleLoginSubmit} className="space-y-4 text-left" noValidate>
                    <div className="text-center mb-5">
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Welcome Back</h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Log in with your username, email, or phone.
                      </p>
                    </div>

                    {/* Identifier */}
                    <div className="space-y-1">
                      <label htmlFor="login-id" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Username, Email, or Phone
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          id="login-id"
                          type="text"
                          value={loginIdentifier}
                          onChange={(e) => setLoginIdentifier(e.target.value)}
                          placeholder="e.g. nidhi_kumari, student@college.edu"
                          className="w-full h-11 pl-10 pr-3.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                          required
                          autoComplete="username"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <label htmlFor="login-pwd" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Password
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setMode('forgot_password');
                            setGlobalError(null);
                          }}
                          className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Lock className="w-4 h-4" />
                        </div>
                        <input
                          id="login-pwd"
                          type={showPassword ? 'text' : 'password'}
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="w-full h-11 pl-10 pr-10 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                          required
                          autoComplete="current-password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!isLoginFormValid || isSubmitting}
                      className="w-full h-11 mt-2 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Verify with 2FA OTP</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    {/* Pre-seeded demo account helper */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
                      <p className="text-[11px] text-slate-400 mb-1">Pre-configured Demo Student:</p>
                      <button
                        type="button"
                        onClick={() => {
                          setLoginIdentifier('nidhi_kumari');
                          setLoginPassword('Fresher@2026!');
                        }}
                        className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3" /> Auto-fill Demo (nidhi_kumari / Fresher@2026!)
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <OtpInput
                      value={otpValue}
                      onChange={(v) => {
                        setOtpValue(v);
                        if (otpError) setOtpError(null);
                      }}
                      onComplete={(v) => handleVerifyLoginOtp(v)}
                      onResend={handleResendOtp}
                      maskedTarget={maskedContact}
                      title="Two-Factor Security"
                      subtitle="Enter the 6-digit verification code sent to your registered contact."
                      remainingAttempts={remainingAttempts}
                      isLocked={isLocked}
                      lockedMinutes={lockedMinutes}
                      error={otpError}
                      disabled={isSubmitting}
                    />

                    <button
                      type="button"
                      onClick={() => handleVerifyLoginOtp(otpValue)}
                      disabled={otpValue.length !== 6 || isSubmitting || isLocked}
                      className="w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <ShieldCheck className="w-4 h-4" />
                          <span>Verify & Log In</span>
                        </>
                      )}
                    </button>

                    <div className="text-center pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setIsLoginOtpStep(false);
                          setOtpValue('');
                          setOtpError(null);
                        }}
                        className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white font-semibold cursor-pointer"
                      >
                        ← Back to edit credentials
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* -------------------- FLOW C: FORGOT PASSWORD -------------------- */}
            {mode === 'forgot_password' && (
              <div>
                {!isForgotOtpStep && !isNewPasswordStep && (
                  <form onSubmit={handleForgotSubmit} className="space-y-4 text-left" noValidate>
                    <div className="text-center mb-4">
                      <div className="inline-flex p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 mb-2 border border-amber-200/50">
                        <KeyRound className="w-6 h-6" />
                      </div>
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recover Password</h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Enter your username, registered email, or phone number to receive a recovery OTP.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="forgot-id" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Account Identifier
                      </label>
                      <input
                        id="forgot-id"
                        type="text"
                        value={forgotIdentifier}
                        onChange={(e) => setForgotIdentifier(e.target.value)}
                        placeholder="e.g. nidhi_kumari or student@college.edu"
                        className="w-full h-11 px-3.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!forgotIdentifier || isSubmitting}
                      className="w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Send 6-Digit Recovery OTP</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <div className="text-center pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setMode('login');
                          setGlobalError(null);
                        }}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                      >
                        ← Back to Login
                      </button>
                    </div>
                  </form>
                )}

                {isForgotOtpStep && (
                  <div className="space-y-4">
                    <OtpInput
                      value={otpValue}
                      onChange={(v) => {
                        setOtpValue(v);
                        if (otpError) setOtpError(null);
                      }}
                      onComplete={(v) => handleVerifyForgotOtp(v)}
                      onResend={handleResendOtp}
                      maskedTarget={maskedContact}
                      title="Recovery Code Verification"
                      subtitle="Enter the 6-digit recovery code sent to your registered contact."
                      remainingAttempts={remainingAttempts}
                      isLocked={isLocked}
                      lockedMinutes={lockedMinutes}
                      error={otpError}
                      disabled={isSubmitting}
                    />

                    <button
                      type="button"
                      onClick={() => handleVerifyForgotOtp(otpValue)}
                      disabled={otpValue.length !== 6 || isSubmitting || isLocked}
                      className="w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <span>Verify & Continue</span>
                      )}
                    </button>
                  </div>
                )}

                {isNewPasswordStep && (
                  <form onSubmit={handleResetPasswordSubmit} className="space-y-3.5 text-left" noValidate>
                    <div className="text-center mb-4">
                      <div className="inline-flex p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mb-2 border border-emerald-200/50">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Create New Password</h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Set a new password meeting all security requirements.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="forgot-new-pwd" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        New Password <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="forgot-new-pwd"
                          type={showNewPassword ? 'text' : 'password'}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Min 8 chars, Aa, 1, !@#"
                          className="w-full h-11 px-3.5 pr-10 bg-slate-50 dark:bg-slate-800/80 border rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 cursor-pointer"
                        >
                          {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <PasswordStrengthMeter password={newPassword} showCriteria={true} />
                    </div>

                    <div className="space-y-1 pt-1">
                      <label htmlFor="forgot-confirm-pwd" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Confirm New Password <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="forgot-confirm-pwd"
                        type="password"
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="Re-type new password"
                        className="w-full h-11 px-3.5 bg-slate-50 dark:bg-slate-800/80 border rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none"
                        required
                      />
                      {confirmPasswordError && (
                        <p role="alert" className="text-[11px] text-rose-600 dark:text-rose-400">
                          {confirmPasswordError}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={getPasswordScore(newPassword) < 5 || newPassword !== confirmNewPassword || isSubmitting}
                      className="w-full h-11 mt-3 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Save Password & Log In</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Privacy & Security Note */}
          <div className="text-center text-[11px] text-slate-400 dark:text-slate-500 space-y-1">
            <p className="flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
              <span>Passwords securely salted and hashed with bcrypt. 2FA protected.</span>
            </p>
            <p>UniMate &copy; {new Date().getFullYear()} Your College Companion · Everything you need for college, all in one place.</p>
          </div>
        </div>
      </main>
    </div>
  );
};
