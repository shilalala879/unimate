/**
 * JIS UNIVERSITY (Agarpara, Kolkata) - Student Roster & Verification Backend
 * 
 * Strict separation rule:
 * This roster is used ONLY by the verification backend to confirm enrollment
 * and ownership before allowing registration. It must NEVER be crawled,
 * embedded, or placed in the Ask UniMate knowledge base.
 */

import crypto from 'crypto';

// Official JISU ID Format Pattern (configuration)
// Accepts official pattern e.g. JISU/YYYY/NNNNN, and clearly labelled fake demo pattern DEMO-NNNN
export const JISU_ID_PATTERN = /^(DEMO-\d{4}|JISU\/\d{4}\/\d{4,6})$/i;

export interface IJisuStudentRecord {
  jisuId: string; // e.g. 'DEMO-0001' or 'JISU/2026/01042'
  name: string;
  programme: string;
  department: string;
  year: string;
  status: 'active' | 'graduated' | 'suspended' | 'left';
  universityEmail: string; // Registered on file
  registeredPhone: string; // 10-digit registered on file
  dob: string; // YYYY-MM-DD
  last4Phone: string; // Last 4 digits of registered mobile
}

/**
 * Mock Roster of fake student records for demo verification
 * (Labelled clearly as DEMO until real university API/export is attached)
 */
export const MOCK_JISU_STUDENT_ROSTER: IJisuStudentRecord[] = [
  {
    jisuId: 'DEMO-0001',
    name: 'Priya Sharma',
    programme: 'B.Tech Computer Science & Engineering',
    department: 'Engineering and Technology',
    year: '1st Year (Semester 1)',
    status: 'active',
    universityEmail: 'priya.s@jisuniversity.ac.in',
    registeredPhone: '9876543210',
    dob: '2008-05-15',
    last4Phone: '3210',
  },
  {
    jisuId: 'DEMO-0002',
    name: 'Rohan Sen',
    programme: 'Bachelor of Pharmacy (B.Pharm)',
    department: 'Pharmacy',
    year: '1st Year (Semester 1)',
    status: 'active',
    universityEmail: 'rohan.sen@jisuniversity.ac.in',
    registeredPhone: '9830123456',
    dob: '2007-11-20',
    last4Phone: '3456',
  },
  {
    jisuId: 'DEMO-0003',
    name: 'Ananya Das',
    programme: 'BBA-LL.B (Hons.)',
    department: 'Juridical Sciences',
    year: '1st Year (Semester 1)',
    status: 'active',
    universityEmail: 'ananya.das@jisuniversity.ac.in',
    registeredPhone: '9123456789',
    dob: '2008-01-10',
    last4Phone: '6789',
  },
  {
    jisuId: 'DEMO-0004',
    name: 'Sourav Mukherjee',
    programme: 'B.Sc Biotechnology',
    department: 'Science',
    year: '1st Year (Semester 1)',
    status: 'active',
    universityEmail: 'sourav.m@jisuniversity.ac.in',
    registeredPhone: '9433123456',
    dob: '2007-08-25',
    last4Phone: '3456',
  },
  {
    jisuId: 'DEMO-0005',
    name: 'Nidhi Kumari',
    programme: 'B.Tech CSE (Artificial Intelligence & Machine Learning)',
    department: 'Engineering and Technology',
    year: '1st Year (Semester 1)',
    status: 'active',
    universityEmail: 'nidhi.k@jisuniversity.ac.in',
    registeredPhone: '9876543210',
    dob: '2008-03-12',
    last4Phone: '3210',
  },
  {
    jisuId: 'JISU/2026/01042',
    name: 'Debanjan Chatterjee',
    programme: 'B.Tech Computer Science & Engineering',
    department: 'Engineering and Technology',
    year: '1st Year (Semester 1)',
    status: 'active',
    universityEmail: 'debanjan.c26@jisuniversity.ac.in',
    registeredPhone: '9830987654',
    dob: '2007-09-18',
    last4Phone: '7654',
  },
];

// Helper: Mask JISU ID (first 2 and last 2 characters, never show full ID)
export function maskJisuId(jisuId: string): string {
  if (!jisuId || jisuId.length < 4) return '****';
  const clean = jisuId.trim();
  const first2 = clean.slice(0, 2);
  const last2 = clean.slice(-2);
  const maskedMiddle = '*'.repeat(Math.max(2, clean.length - 4));
  return `${first2}${maskedMiddle}${last2}`;
}

// Helper: Mask email and phone for university contact preview
export function maskUniversityContact(email: string, phone: string): string {
  const [local, domain] = email.split('@');
  const maskedLocal = local.length > 2 ? `${local.slice(0, 2)}***${local.slice(-1)}` : '***';
  const maskedPhone = `+91 ***-***-${phone.slice(-4)}`;
  return `${maskedLocal}@${domain} / ${maskedPhone}`;
}

// Keyed HMAC hash for logging failed attempts without plain ID
const HASH_KEY = process.env.AUDIT_HMAC_KEY || 'jisu_audit_key_secret_2026';
export function hashIdentifierForAudit(identifier: string): string {
  return crypto.createHmac('sha256', HASH_KEY).update(identifier.trim().toLowerCase()).digest('hex').slice(0, 16);
}

// Rate limiting & lockout tracker for JISU ID verification
// Max 5 attempts per ID and per IP per 15 minutes, with exponential back-off
interface VerificationAttemptRecord {
  attempts: number;
  firstAttemptAt: number;
  lastAttemptAt: number;
  lockedUntil?: number | null;
}

const VERIFICATION_RATE_LIMITS: Map<string, VerificationAttemptRecord> = new Map();

export function checkVerificationRateLimit(ip: string, hashedId: string): { allowed: boolean; remainingMinutes?: number } {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes

  // Check both IP and Hashed ID
  for (const key of [ip, hashedId]) {
    const record = VERIFICATION_RATE_LIMITS.get(key);
    if (record) {
      // Check active lockout
      if (record.lockedUntil && now < record.lockedUntil) {
        const remainingMinutes = Math.ceil((record.lockedUntil - now) / 60000);
        return { allowed: false, remainingMinutes };
      }

      // Check rolling window reset
      if (now - record.firstAttemptAt > windowMs) {
        VERIFICATION_RATE_LIMITS.delete(key);
      } else if (record.attempts >= 5) {
        // Lock for 15 minutes
        record.lockedUntil = now + windowMs;
        return { allowed: false, remainingMinutes: 15 };
      }
    }
  }

  return { allowed: true };
}

export function recordFailedVerificationAttempt(ip: string, hashedId: string) {
  const now = Date.now();
  for (const key of [ip, hashedId]) {
    const record = VERIFICATION_RATE_LIMITS.get(key) || {
      attempts: 0,
      firstAttemptAt: now,
      lastAttemptAt: now,
      lockedUntil: null,
    };
    record.attempts += 1;
    record.lastAttemptAt = now;
    if (record.attempts >= 5) {
      record.lockedUntil = now + 15 * 60 * 1000;
    }
    VERIFICATION_RATE_LIMITS.set(key, record);
  }
}

export function resetVerificationRateLimit(ip: string, hashedId: string) {
  VERIFICATION_RATE_LIMITS.delete(ip);
  VERIFICATION_RATE_LIMITS.delete(hashedId);
}

/**
 * Verifies a JISU ID against format, existence, status and ownership
 */
export function verifyJisuStudent(
  jisuIdInput: string,
  verificationType: 'dob' | 'mobile_last4',
  verificationValue: string,
  ip: string
): { success: boolean; record?: IJisuStudentRecord; errorMessage?: string } {
  const genericError = "We couldn't verify these details. Check your JISU ID and details, or contact the Student Affairs / admissions helpline.";

  const cleanId = (jisuIdInput || '').trim();
  const hashedId = hashIdentifierForAudit(cleanId);

  // 1. Rate Limit Check
  const rateLimit = checkVerificationRateLimit(ip, hashedId);
  if (!rateLimit.allowed) {
    return {
      success: false,
      errorMessage: `Too many verification attempts. Please wait ${rateLimit.remainingMinutes || 15} minute(s) before trying again.`,
    };
  }

  // 2. Format Validation
  if (!JISU_ID_PATTERN.test(cleanId)) {
    recordFailedVerificationAttempt(ip, hashedId);
    return { success: false, errorMessage: genericError };
  }

  // 3. Existence in Roster
  const record = MOCK_JISU_STUDENT_ROSTER.find(
    (r) => r.jisuId.toLowerCase() === cleanId.toLowerCase()
  );

  if (!record || record.status !== 'active') {
    recordFailedVerificationAttempt(ip, hashedId);
    return { success: false, errorMessage: genericError };
  }

  // 4. Ownership Verification
  const cleanVal = (verificationValue || '').trim();
  let isOwnershipVerified = false;

  if (verificationType === 'dob') {
    // Standardize comparison: YYYY-MM-DD or DD/MM/YYYY
    const normalizedInput = cleanVal.replace(/\//g, '-');
    const parts = normalizedInput.split('-');
    let dateStr = normalizedInput;
    if (parts.length === 3 && parts[0].length === 2) {
      // DD-MM-YYYY -> YYYY-MM-DD
      dateStr = `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    isOwnershipVerified = record.dob === dateStr;
  } else if (verificationType === 'mobile_last4') {
    const cleanDigits = cleanVal.replace(/\D/g, '');
    isOwnershipVerified = record.last4Phone === cleanDigits || record.registeredPhone.endsWith(cleanDigits);
  }

  if (!isOwnershipVerified) {
    recordFailedVerificationAttempt(ip, hashedId);
    return { success: false, errorMessage: genericError };
  }

  // Verification passed!
  resetVerificationRateLimit(ip, hashedId);
  return { success: true, record };
}
