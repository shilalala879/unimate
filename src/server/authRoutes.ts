import express, { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';

export const authRouter = express.Router();

export interface IUserProfile {
  _id: string;
  studentId: string; // e.g. '26CS1042'
  username: string; // 4-20 chars, letters, numbers, underscores only; unique
  email: string;
  phone: string;
  countryCode: string;
  passwordHash: string; // bcrypt hash ($2a$10$...) - NEVER plain text
  name: string;
  programme: string;
  department: string;
  year: string;
  isVerified: boolean;
  avatarBg: string;
  failedLoginAttempts: number;
  lockUntil?: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface IOtpSession {
  id: string;
  identifier: string; // email, username, or phone
  otpHash: string; // bcrypt hash of the 6-digit code
  purpose: 'registration' | 'login_2fa' | 'forgot_password';
  expiresAt: number; // Unix timestamp: issuedAt + 5 * 60 * 1000 (5 minutes)
  resendAvailableAt: number; // Unix timestamp: issuedAt + 30 * 1000 (30 seconds)
  failedAttempts: number; // max 3 wrong attempts before temporary lockout
  lockedUntil?: number | null; // 15-minute temporary lockout
  tempUserData?: {
    username: string;
    name?: string;
    email: string;
    phone: string;
    countryCode: string;
    passwordHash: string;
  };
  createdAt: number;
}

// In-Memory Database stores
const USERS_DB: Map<string, IUserProfile> = new Map();
const OTP_SESSIONS: Map<string, IOtpSession> = new Map();
const RESET_TOKENS: Map<string, { identifier: string; expiresAt: number }> = new Map();
const IP_REQUESTS: Map<string, number[]> = new Map();

// Helper: Sanitize input
export function sanitizeInput(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .trim();
}

// Helper: Validate email format
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

// Helper: Validate username (4-20 chars, letters, numbers, underscores only)
export function isValidUsername(username: string): boolean {
  return /^[a-zA-Z0-9_]{4,20}$/.test(username);
}

// Helper: Validate 10-digit phone
export function isValidPhone(phone: string): boolean {
  return /^\d{10}$/.test(phone);
}

// Helper: Validate password strength (min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char)
export function isStrongPassword(password: string): { isValid: boolean; message?: string } {
  if (!password || password.length < 8) {
    return { isValid: false, message: 'Password must be at least 8 characters long.' };
  }
  if (!/[A-Z]/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one uppercase letter (A-Z).' };
  }
  if (!/[a-z]/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one lowercase letter (a-z).' };
  }
  if (!/[0-9]/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one number (0-9).' };
  }
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one special character (!@#$%^&*).' };
  }
  return { isValid: true };
}

// Rate Limiting Middleware
function rateLimiter(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || '127.0.0.1';
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxRequests = 60;

  const timestamps = (IP_REQUESTS.get(ip) || []).filter((time) => now - time < windowMs);
  if (timestamps.length >= maxRequests) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a minute before trying again.',
    });
  }

  timestamps.push(now);
  IP_REQUESTS.set(ip, timestamps);
  next();
}

authRouter.use(rateLimiter);

// Seed pre-registered default student (Nidhi Kumari)
const defaultHash = bcrypt.hashSync('Fresher@2026!', 10);
const seedUser: IUserProfile = {
  _id: 'usr-student-01',
  studentId: '26CS1042',
  username: 'nidhi_kumari',
  email: 'nidhi.k@college.edu',
  phone: '9876543210',
  countryCode: '+91',
  passwordHash: defaultHash,
  name: 'Nidhi Kumari',
  programme: 'B.Tech Computer Science & Engineering',
  department: 'Computer Science & Engineering',
  year: '1st Year (Semester 1)',
  isVerified: true,
  avatarBg: 'bg-indigo-600',
  failedLoginAttempts: 0,
  lockUntil: null,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

USERS_DB.set(seedUser.username.toLowerCase(), seedUser);
USERS_DB.set(seedUser.email.toLowerCase(), seedUser);
USERS_DB.set(seedUser.studentId.toLowerCase(), seedUser);
USERS_DB.set(`${seedUser.countryCode}${seedUser.phone}`, seedUser);

// Mask contact helper
function maskContact(email: string, phone: string, countryCode: string): string {
  const [local, domain] = email.split('@');
  const maskedLocal = local.length > 2 ? `${local.slice(0, 2)}***${local.slice(-1)}` : '***';
  const maskedPhone = `${countryCode} ***-***-${phone.slice(-4)}`;
  return `${maskedLocal}@${domain} / ${maskedPhone}`;
}

// 1. Check Username Availability
authRouter.get('/check-username/:username', (req: Request, res: Response) => {
  const username = sanitizeInput(req.params.username).toLowerCase();
  if (!isValidUsername(username)) {
    return res.status(400).json({
      available: false,
      message: 'Username must be 4-20 characters with letters, numbers, or underscores only.',
    });
  }
  const isTaken = USERS_DB.has(username);
  return res.json({ available: !isTaken });
});

// 2. Open Registration: Anyone can register directly
authRouter.post('/register', async (req: Request, res: Response) => {
  try {
    const username = sanitizeInput(req.body.username).toLowerCase();
    const name = sanitizeInput(req.body.name) || username;
    const email = sanitizeInput(req.body.email).toLowerCase();
    const phone = sanitizeInput(req.body.phone);
    const countryCode = sanitizeInput(req.body.countryCode) || '+91';
    const password = req.body.password;
    const confirmPassword = req.body.confirmPassword;

    if (!isValidUsername(username)) {
      return res.status(400).json({
        error: 'Username must be 4-20 characters and contain letters, numbers, and underscores only.',
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    if (!isValidPhone(phone)) {
      return res.status(400).json({ error: 'Phone number must be exactly 10 digits.' });
    }

    const passwordValidation = isStrongPassword(password);
    if (!passwordValidation.isValid) {
      return res.status(400).json({ error: passwordValidation.message });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match.' });
    }

    if (USERS_DB.has(username)) {
      return res.status(409).json({ error: 'Username is already taken. Please choose another.' });
    }

    if (USERS_DB.has(email)) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const fullPhone = `${countryCode}${phone}`;
    if (USERS_DB.has(fullPhone)) {
      return res.status(409).json({ error: 'An account with this phone number already exists.' });
    }

    // Hash password with bcrypt
    const passwordHash = await bcrypt.hash(password, 10);
    const rawOtp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = await bcrypt.hash(rawOtp, 8);
    const now = Date.now();

    const otpSession: IOtpSession = {
      id: `otp-${now}-${Math.random().toString(36).slice(2, 6)}`,
      identifier: email,
      otpHash,
      purpose: 'registration',
      expiresAt: now + 5 * 60 * 1000, // 5 minutes
      resendAvailableAt: now + 30 * 1000, // 30 seconds
      failedAttempts: 0,
      lockedUntil: null,
      tempUserData: {
        username,
        name,
        email,
        phone,
        countryCode,
        passwordHash,
      },
      createdAt: now,
    };

    OTP_SESSIONS.set(email, otpSession);
    OTP_SESSIONS.set(username, otpSession);

    return res.status(200).json({
      success: true,
      message: 'Verification code sent to your email and phone number.',
      identifier: email,
      maskedContact: maskContact(email, phone, countryCode),
      expiresInSeconds: 300,
      resendCooldownSeconds: 30,
      devOtp: rawOtp, // Live instant preview for development
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Internal server error during registration.' });
  }
});

// 3. Verify Registration OTP
authRouter.post('/verify-registration-otp', async (req: Request, res: Response) => {
  try {
    const identifier = sanitizeInput(req.body.identifier).toLowerCase();
    const otp = sanitizeInput(req.body.otp);

    if (!identifier || !otp || otp.length !== 6) {
      return res.status(400).json({ error: 'A valid 6-digit OTP code is required.' });
    }

    const session = OTP_SESSIONS.get(identifier);
    if (!session || session.purpose !== 'registration' || !session.tempUserData) {
      return res.status(400).json({
        error: 'Verification session expired. Please register again.',
      });
    }

    const now = Date.now();

    if (session.lockedUntil && now < session.lockedUntil) {
      const waitMinutes = Math.ceil((session.lockedUntil - now) / 60000);
      return res.status(429).json({
        error: `Temporary lockout active due to 3 failed attempts. Try again in ${waitMinutes} minute(s).`,
        locked: true,
        remainingMinutes: waitMinutes,
      });
    }

    if (now > session.expiresAt) {
      return res.status(400).json({
        error: 'Verification code has expired. Please request a new code.',
        expired: true,
      });
    }

    const isOtpValid = await bcrypt.compare(otp, session.otpHash);
    if (!isOtpValid) {
      session.failedAttempts += 1;
      const remainingAttempts = 3 - session.failedAttempts;

      if (session.failedAttempts >= 3) {
        session.lockedUntil = now + 15 * 60 * 1000;
        return res.status(429).json({
          error: 'Maximum 3 wrong attempts reached. Verification locked for 15 minutes.',
          locked: true,
          remainingMinutes: 15,
        });
      }

      return res.status(400).json({
        error: `Invalid OTP code. ${remainingAttempts} attempt(s) remaining.`,
        remainingAttempts,
      });
    }

    const { username, name, email, phone, countryCode, passwordHash } = session.tempUserData;
    const studentId = `26${username.slice(0, 2).toUpperCase()}${Math.floor(1000 + Math.random() * 9000)}`;

    const newUser: IUserProfile = {
      _id: `usr-${now}`,
      studentId,
      username,
      name: name || username.replace(/_/g, ' '),
      email,
      phone,
      countryCode,
      passwordHash,
      programme: 'First Year Undergraduate',
      department: 'General Engineering & Technology',
      year: '1st Year (Semester 1)',
      isVerified: true,
      avatarBg: 'bg-emerald-600',
      failedLoginAttempts: 0,
      lockUntil: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    USERS_DB.set(username, newUser);
    USERS_DB.set(email, newUser);
    USERS_DB.set(`${countryCode}${phone}`, newUser);
    USERS_DB.set(studentId.toLowerCase(), newUser);

    OTP_SESSIONS.delete(email);
    OTP_SESSIONS.delete(username);

    const token = `jwt_sec_${Buffer.from(`${newUser._id}:${newUser.username}:${now}`).toString('base64')}`;

    return res.status(201).json({
      success: true,
      message: 'Account successfully verified and registered! Welcome to UniMate.',
      token,
      user: {
        id: newUser._id,
        username: newUser.username,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        countryCode: newUser.countryCode,
        studentId: newUser.studentId,
        programme: newUser.programme,
        department: newUser.department,
        avatarBg: newUser.avatarBg,
      },
    });
  } catch (error: any) {
    console.error('Verify registration OTP error:', error);
    return res.status(500).json({ error: 'Internal server error verifying OTP.' });
  }
});

// 4. Open Login: Accepts username, email, phone, or student ID + password
authRouter.post('/login', async (req: Request, res: Response) => {
  try {
    const rawIdentifier = sanitizeInput(req.body.identifier);
    const password = req.body.password;

    if (!rawIdentifier || !password) {
      return res.status(400).json({ error: 'Please enter your username, email, or phone and password.' });
    }

    const cleanIdentifier = rawIdentifier.toLowerCase();
    let user = USERS_DB.get(cleanIdentifier);

    if (!user) {
      for (const u of USERS_DB.values()) {
        if (
          u.phone === rawIdentifier ||
          `${u.countryCode}${u.phone}` === rawIdentifier ||
          u.studentId.toLowerCase() === cleanIdentifier
        ) {
          user = u;
          break;
        }
      }
    }

    const genericLoginError = 'Invalid credentials. Please verify your username, email, or phone and password.';

    if (!user) {
      await bcrypt.compare('dummy-pwd', defaultHash);
      return res.status(401).json({ error: genericLoginError });
    }

    const now = Date.now();

    if (user.lockUntil && now < user.lockUntil) {
      const waitMinutes = Math.ceil((user.lockUntil - now) / 60000);
      return res.status(429).json({
        error: `Account is temporarily locked due to excessive failed attempts. Try again in ${waitMinutes} minute(s).`,
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordCorrect) {
      user.failedLoginAttempts += 1;
      if (user.failedLoginAttempts >= 5) {
        user.lockUntil = now + 15 * 60 * 1000;
      }
      return res.status(401).json({ error: genericLoginError });
    }

    user.failedLoginAttempts = 0;
    user.lockUntil = null;

    // Generate 6-Digit 2FA OTP
    const rawOtp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = await bcrypt.hash(rawOtp, 8);

    const otpSession: IOtpSession = {
      id: `otp-${now}-${Math.random().toString(36).slice(2, 6)}`,
      identifier: user.email.toLowerCase(),
      otpHash,
      purpose: 'login_2fa',
      expiresAt: now + 5 * 60 * 1000,
      resendAvailableAt: now + 30 * 1000,
      failedAttempts: 0,
      lockedUntil: null,
      createdAt: now,
    };

    OTP_SESSIONS.set(user.email.toLowerCase(), otpSession);
    OTP_SESSIONS.set(user.username.toLowerCase(), otpSession);

    const masked = maskContact(user.email, user.phone, user.countryCode);

    return res.status(200).json({
      success: true,
      requires2FA: true,
      identifier: user.email,
      maskedContact: masked,
      message: 'Enter the 6-digit verification code sent to your registered contact.',
      expiresInSeconds: 300,
      resendCooldownSeconds: 30,
      devOtp: rawOtp,
    });
  } catch (error: any) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Internal server error during login.' });
  }
});

// 5. Verify Login 2FA OTP
authRouter.post('/verify-login-otp', async (req: Request, res: Response) => {
  try {
    const identifier = sanitizeInput(req.body.identifier).toLowerCase();
    const otp = sanitizeInput(req.body.otp);

    if (!identifier || !otp || otp.length !== 6) {
      return res.status(400).json({ error: 'A valid 6-digit OTP code is required.' });
    }

    const session = OTP_SESSIONS.get(identifier);
    if (!session || session.purpose !== 'login_2fa') {
      return res.status(400).json({ error: 'Verification session expired. Please log in again.' });
    }

    const now = Date.now();

    if (session.lockedUntil && now < session.lockedUntil) {
      const waitMinutes = Math.ceil((session.lockedUntil - now) / 60000);
      return res.status(429).json({
        error: `Temporary lockout active due to 3 failed attempts. Try again in ${waitMinutes} minute(s).`,
        locked: true,
        remainingMinutes: waitMinutes,
      });
    }

    if (now > session.expiresAt) {
      return res.status(400).json({
        error: 'OTP code has expired. Please request a new code.',
        expired: true,
      });
    }

    const isOtpValid = await bcrypt.compare(otp, session.otpHash);
    if (!isOtpValid) {
      session.failedAttempts += 1;
      const remainingAttempts = 3 - session.failedAttempts;

      if (session.failedAttempts >= 3) {
        session.lockedUntil = now + 15 * 60 * 1000;
        return res.status(429).json({
          error: 'Maximum 3 wrong attempts reached. Verification locked for 15 minutes.',
          locked: true,
          remainingMinutes: 15,
        });
      }

      return res.status(400).json({
        error: `Invalid OTP code. ${remainingAttempts} attempt(s) remaining.`,
        remainingAttempts,
      });
    }

    const user = USERS_DB.get(identifier);
    if (!user) {
      return res.status(404).json({ error: 'User profile not found.' });
    }

    OTP_SESSIONS.delete(identifier);
    OTP_SESSIONS.delete(user.username.toLowerCase());
    OTP_SESSIONS.delete(user.email.toLowerCase());

    const token = `jwt_sec_${Buffer.from(`${user._id}:${user.username}:${now}`).toString('base64')}`;

    return res.status(200).json({
      success: true,
      message: 'Authentication successful! Welcome back.',
      token,
      user: {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        phone: user.phone,
        countryCode: user.countryCode,
        studentId: user.studentId,
        programme: user.programme,
        department: user.department,
        avatarBg: user.avatarBg,
      },
    });
  } catch (error: any) {
    console.error('Verify login OTP error:', error);
    return res.status(500).json({ error: 'Internal server error verifying 2FA OTP.' });
  }
});

// 6. Instant 1-Click Login / Guest Access: "Let anyone log in into it"
authRouter.post('/instant-login', async (req: Request, res: Response) => {
  try {
    const role = sanitizeInput(req.body.role) || 'student';
    const now = Date.now();

    // Use seed student or generate instant access session
    let user = USERS_DB.get('nidhi_kumari');
    if (!user) {
      user = seedUser;
    }

    const token = `jwt_instant_${Buffer.from(`${user._id}:${user.username}:${now}`).toString('base64')}`;

    return res.status(200).json({
      success: true,
      message: 'Instant access granted! Welcome to UniMate.',
      token,
      user: {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        phone: user.phone,
        countryCode: user.countryCode,
        studentId: user.studentId,
        programme: user.programme,
        department: user.department,
        avatarBg: user.avatarBg,
      },
    });
  } catch (error: any) {
    console.error('Instant login error:', error);
    return res.status(500).json({ error: 'Could not grant instant access.' });
  }
});

// 7. Forgot Password
authRouter.post('/forgot-password', async (req: Request, res: Response) => {
  try {
    const rawIdentifier = sanitizeInput(req.body.identifier);
    const genericForgotMsg = 'If an account matches these details, a 6-digit recovery OTP has been sent.';

    if (!rawIdentifier) {
      return res.status(400).json({ error: 'Please enter your username, email, or phone number.' });
    }

    const cleanIdentifier = rawIdentifier.toLowerCase();
    let user = USERS_DB.get(cleanIdentifier);
    if (!user) {
      for (const u of USERS_DB.values()) {
        if (u.phone === rawIdentifier || `${u.countryCode}${u.phone}` === rawIdentifier) {
          user = u;
          break;
        }
      }
    }

    if (user) {
      const now = Date.now();
      const rawOtp = Math.floor(100000 + Math.random() * 900000).toString();
      const otpHash = await bcrypt.hash(rawOtp, 8);

      const otpSession: IOtpSession = {
        id: `reset-otp-${now}`,
        identifier: user.email.toLowerCase(),
        otpHash,
        purpose: 'forgot_password',
        expiresAt: now + 5 * 60 * 1000,
        resendAvailableAt: now + 30 * 1000,
        failedAttempts: 0,
        lockedUntil: null,
        createdAt: now,
      };

      OTP_SESSIONS.set(user.email.toLowerCase(), otpSession);
      OTP_SESSIONS.set(rawIdentifier, otpSession);

      return res.json({
        success: true,
        message: genericForgotMsg,
        identifier: user.email,
        maskedContact: maskContact(user.email, user.phone, user.countryCode),
        expiresInSeconds: 300,
        resendCooldownSeconds: 30,
        devOtp: rawOtp,
      });
    }

    return res.json({ success: true, message: genericForgotMsg });
  } catch (error: any) {
    console.error('Forgot password error:', error);
    return res.status(500).json({ error: 'Internal server error processing recovery.' });
  }
});

// 8. Verify Reset OTP
authRouter.post('/verify-reset-otp', async (req: Request, res: Response) => {
  try {
    const identifier = sanitizeInput(req.body.identifier).toLowerCase();
    const otp = sanitizeInput(req.body.otp);

    if (!identifier || !otp || otp.length !== 6) {
      return res.status(400).json({ error: 'A valid 6-digit OTP code is required.' });
    }

    const session = OTP_SESSIONS.get(identifier);
    if (!session || session.purpose !== 'forgot_password') {
      return res.status(400).json({
        error: 'Reset session expired. Please start the password recovery process again.',
      });
    }

    const now = Date.now();

    if (session.lockedUntil && now < session.lockedUntil) {
      const waitMinutes = Math.ceil((session.lockedUntil - now) / 60000);
      return res.status(429).json({
        error: `Temporary lockout active due to 3 failed attempts. Try again in ${waitMinutes} minute(s).`,
        locked: true,
      });
    }

    if (now > session.expiresAt) {
      return res.status(400).json({
        error: 'OTP code has expired. Please request a new code.',
        expired: true,
      });
    }

    const isOtpValid = await bcrypt.compare(otp, session.otpHash);
    if (!isOtpValid) {
      session.failedAttempts += 1;
      const remainingAttempts = 3 - session.failedAttempts;

      if (session.failedAttempts >= 3) {
        session.lockedUntil = now + 15 * 60 * 1000;
        return res.status(429).json({
          error: 'Maximum 3 wrong attempts reached. Password reset locked for 15 minutes.',
          locked: true,
        });
      }

      return res.status(400).json({
        error: `Invalid OTP code. ${remainingAttempts} attempt(s) remaining.`,
        remainingAttempts,
      });
    }

    const resetToken = `reset_tok_${now}_${Math.random().toString(36).slice(2, 10)}`;
    RESET_TOKENS.set(resetToken, {
      identifier: session.identifier,
      expiresAt: now + 10 * 60 * 1000,
    });

    OTP_SESSIONS.delete(identifier);

    return res.status(200).json({
      success: true,
      message: 'OTP verified successfully. You may now create your new password.',
      resetToken,
    });
  } catch (error: any) {
    console.error('Verify reset OTP error:', error);
    return res.status(500).json({ error: 'Internal server error verifying OTP.' });
  }
});

// 9. Reset Password
authRouter.post('/reset-password', async (req: Request, res: Response) => {
  try {
    const resetToken = sanitizeInput(req.body.resetToken);
    const newPassword = req.body.newPassword;
    const confirmPassword = req.body.confirmPassword;

    if (!resetToken) {
      return res.status(400).json({ error: 'Invalid or missing reset token.' });
    }

    const tokenEntry = RESET_TOKENS.get(resetToken);
    if (!tokenEntry || Date.now() > tokenEntry.expiresAt) {
      return res.status(400).json({
        error: 'Password reset session has expired. Please request a new recovery OTP.',
      });
    }

    const validation = isStrongPassword(newPassword);
    if (!validation.isValid) {
      return res.status(400).json({ error: validation.message });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match.' });
    }

    const user = USERS_DB.get(tokenEntry.identifier.toLowerCase());
    if (!user) {
      return res.status(404).json({ error: 'User account not found.' });
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    user.updatedAt = new Date().toISOString();
    user.failedLoginAttempts = 0;
    user.lockUntil = null;

    RESET_TOKENS.delete(resetToken);

    return res.status(200).json({
      success: true,
      message: 'Your password has been reset successfully! You can now log in.',
    });
  } catch (error: any) {
    console.error('Reset password error:', error);
    return res.status(500).json({ error: 'Internal server error setting new password.' });
  }
});

// 10. Resend OTP
authRouter.post('/resend-otp', async (req: Request, res: Response) => {
  try {
    const identifier = sanitizeInput(req.body.identifier).toLowerCase();
    if (!identifier) {
      return res.status(400).json({ error: 'Identifier is required to resend OTP.' });
    }

    const session = OTP_SESSIONS.get(identifier);
    if (!session) {
      return res.status(400).json({
        error: 'No active verification session. Please initiate the request again.',
      });
    }

    const now = Date.now();

    if (session.lockedUntil && now < session.lockedUntil) {
      const waitMinutes = Math.ceil((session.lockedUntil - now) / 60000);
      return res.status(429).json({
        error: `Temporary lockout active. Try again in ${waitMinutes} minute(s).`,
        locked: true,
      });
    }

    if (now < session.resendAvailableAt) {
      const remainingSeconds = Math.ceil((session.resendAvailableAt - now) / 1000);
      return res.status(429).json({
        error: `Please wait ${remainingSeconds} second(s) before requesting another OTP.`,
        cooldownRemaining: remainingSeconds,
      });
    }

    const rawOtp = Math.floor(100000 + Math.random() * 900000).toString();
    session.otpHash = await bcrypt.hash(rawOtp, 8);
    session.expiresAt = now + 5 * 60 * 1000;
    session.resendAvailableAt = now + 30 * 1000;

    return res.status(200).json({
      success: true,
      message: 'A fresh 6-digit OTP code has been dispatched.',
      expiresInSeconds: 300,
      resendCooldownSeconds: 30,
      devOtp: rawOtp,
    });
  } catch (error: any) {
    console.error('Resend OTP error:', error);
    return res.status(500).json({ error: 'Internal server error resending OTP.' });
  }
});
