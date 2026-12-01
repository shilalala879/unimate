/**
 * UniMate - Authentication & User MongoDB / Mongoose Schemas & TypeScript Definitions
 * 
 * Provides:
 * 1. UserSchema (Mongoose definition & TypeScript interfaces)
 * 2. OtpSessionSchema (TTL index for automatic 5-min expiry, failed attempts tracker)
 * 3. SecurityAuditLogSchema (Rate limiting & brute force audit trail)
 */

export interface IUser {
  _id: string;
  username: string; // 4-20 chars, letters, numbers, underscores only; unique
  email: string; // valid email format; unique
  phone: string; // 10-digit number
  countryCode: string; // e.g., '+91', '+1', '+44'
  passwordHash: string; // bcrypt hash ($2a$10$...) - NEVER plain text
  isVerified: boolean;
  twoFactorEnabled: boolean;
  avatarBg?: string;
  department?: string;
  rollNo?: string;
  failedLoginAttempts: number;
  lockUntil?: number | null; // Timestamp for temporary lockout
  createdAt: string;
  updatedAt: string;
}

export interface IOtpSession {
  id: string;
  identifier: string; // email, username, or phone
  otpHash: string; // bcrypt hash of the 6-digit code
  purpose: 'registration' | 'login_2fa' | 'forgot_password';
  expiresAt: number; // Unix timestamp: issuedAt + 5 * 60 * 1000
  resendAvailableAt: number; // Unix timestamp: issuedAt + 30 * 1000
  failedAttempts: number; // max 3 wrong attempts before temporary lockout
  lockedUntil?: number | null; // 15-minute temporary lockout timestamp
  tempUserData?: {
    username: string;
    email: string;
    phone: string;
    countryCode: string;
    passwordHash: string;
  };
  createdAt: number;
}

export interface ISecurityAuditLog {
  id: string;
  identifier: string;
  action: 'register_attempt' | 'login_attempt' | 'otp_verify' | 'otp_resend' | 'password_reset' | 'lockout_triggered';
  ipAddress?: string;
  userAgent?: string;
  status: 'success' | 'failure' | 'rate_limited' | 'locked';
  timestamp: string;
  details?: string;
}

/**
 * MongoDB / Mongoose Schema Specification Documentation:
 * 
 * ```typescript
 * import mongoose, { Schema } from 'mongoose';
 * 
 * const userSchema = new Schema({
 *   username: {
 *     type: String,
 *     required: [true, 'Username is required'],
 *     unique: true,
 *     trim: true,
 *     lowercase: true,
 *     minlength: [4, 'Username must be at least 4 characters'],
 *     maxlength: [20, 'Username cannot exceed 20 characters'],
 *     match: [/^[a-zA-Z0-9_]{4,20}$/, 'Username can only contain letters, numbers, and underscores'],
 *     index: true,
 *   },
 *   email: {
 *     type: String,
 *     required: [true, 'Email is required'],
 *     unique: true,
 *     trim: true,
 *     lowercase: true,
 *     match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address'],
 *     index: true,
 *   },
 *   phone: {
 *     type: String,
 *     required: [true, 'Phone number is required'],
 *     match: [/^\d{10}$/, 'Phone number must be exactly 10 digits'],
 *   },
 *   countryCode: {
 *     type: String,
 *     required: true,
 *     default: '+91',
 *   },
 *   passwordHash: {
 *     type: String,
 *     required: [true, 'Password hash is required'],
 *     select: false, // Never return in standard queries
 *   },
 *   isVerified: {
 *     type: Boolean,
 *     default: false,
 *   },
 *   twoFactorEnabled: {
 *     type: Boolean,
 *     default: true,
 *   },
 *   failedLoginAttempts: {
 *     type: Number,
 *     default: 0,
 *   },
 *   lockUntil: {
 *     type: Date,
 *     default: null,
 *   },
 * }, { timestamps: true });
 * 
 * const otpSessionSchema = new Schema({
 *   identifier: { type: String, required: true, index: true },
 *   otpHash: { type: String, required: true },
 *   purpose: {
 *     type: String,
 *     enum: ['registration', 'login_2fa', 'forgot_password'],
 *     required: true,
 *   },
 *   expiresAt: {
 *     type: Date,
 *     required: true,
 *     index: { expires: 0 }, // TTL index: automatic document expiry at 5 minutes
 *   },
 *   resendAvailableAt: { type: Date, required: true },
 *   failedAttempts: { type: Number, default: 0, max: 3 },
 *   lockedUntil: { type: Date, default: null },
 *   tempUserData: { type: Object, default: null },
 * }, { timestamps: true });
 * ```
 */
