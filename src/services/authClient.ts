export interface AuthUser {
  id: string;
  username: string;
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  studentId?: string;
  programme?: string;
  department?: string;
  avatarBg?: string;
}

export interface RegisterPayload {
  username: string;
  name?: string;
  email: string;
  phone: string;
  countryCode: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  success: boolean;
  requires2FA?: boolean;
  message?: string;
  error?: string;
  identifier?: string;
  maskedContact?: string;
  token?: string;
  user?: AuthUser;
  devOtp?: string;
  expiresInSeconds?: number;
  resendCooldownSeconds?: number;
  remainingAttempts?: number;
  locked?: boolean;
  remainingMinutes?: number;
  resetToken?: string;
}

const LOCAL_STORAGE_USER_KEY = 'unimate_auth_user';
const LOCAL_STORAGE_TOKEN_KEY = 'unimate_auth_token';
const LEGACY_USER_KEY = 'freshers_hub_auth_user';

class AuthClientService {
  // Check Username Availability
  async checkUsernameAvailability(username: string): Promise<boolean> {
    try {
      const res = await fetch(`/api/auth/check-username/${encodeURIComponent(username)}`);
      if (res.ok) {
        const data = await res.json();
        return !!data.available;
      }
    } catch {
      // fallback
    }
    return true;
  }

  // Open Registration: anyone can sign up
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Registration failed.' };
      }
      return data;
    } catch {
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  }

  // Verify Registration OTP
  async verifyRegistrationOtp(identifier: string, otp: string): Promise<AuthResponse> {
    try {
      const res = await fetch('/api/auth/verify-registration-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, otp }),
      });
      const data = await res.json();
      if (!res.ok) {
        return {
          success: false,
          error: data.error || 'Verification failed.',
          remainingAttempts: data.remainingAttempts,
          locked: data.locked,
          remainingMinutes: data.remainingMinutes,
        };
      }
      if (data.token && data.user) {
        this.saveSession(data.token, data.user);
      }
      return data;
    } catch {
      return { success: false, error: 'Verification failed.' };
    }
  }

  // Standard Login: accepts username, email, or phone + password
  async login(identifier: string, password: string): Promise<AuthResponse> {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return {
          success: false,
          error: data.error || 'Invalid credentials. Please verify your details.',
        };
      }
      return data;
    } catch {
      return { success: false, error: 'Unable to reach server. Please try again.' };
    }
  }

  // Verify Login 2FA OTP
  async verifyLoginOtp(identifier: string, otp: string): Promise<AuthResponse> {
    try {
      const res = await fetch('/api/auth/verify-login-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, otp }),
      });
      const data = await res.json();
      if (!res.ok) {
        return {
          success: false,
          error: data.error || 'Verification failed.',
          remainingAttempts: data.remainingAttempts,
          locked: data.locked,
          remainingMinutes: data.remainingMinutes,
        };
      }
      if (data.token && data.user) {
        this.saveSession(data.token, data.user);
      }
      return data;
    } catch {
      return { success: false, error: 'Verification failed.' };
    }
  }

  // Instant 1-Click Login: Allows anyone to log in instantly without passwords
  async instantLogin(): Promise<AuthResponse> {
    try {
      const res = await fetch('/api/auth/instant-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: 'student' }),
      });
      const data = await res.json();
      if (data.token && data.user) {
        this.saveSession(data.token, data.user);
      }
      return data;
    } catch {
      // Fallback local session
      const fallbackUser: AuthUser = {
        id: 'usr-student-01',
        username: 'student_fresher',
        name: 'Fresher Student',
        email: 'fresher@college.edu',
        phone: '9876543210',
        countryCode: '+91',
        studentId: '26CS1042',
        programme: 'First Year Undergraduate',
        department: 'Computer Science & Engineering',
        avatarBg: 'bg-indigo-600',
      };
      const token = `jwt_fallback_${Date.now()}`;
      this.saveSession(token, fallbackUser);
      return { success: true, token, user: fallbackUser };
    }
  }

  // Forgot Password
  async forgotPassword(identifier: string): Promise<AuthResponse> {
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier }),
      });
      return await res.json();
    } catch {
      return {
        success: true,
        message: 'If an account matches these details, a 6-digit recovery OTP has been sent.',
      };
    }
  }

  // Verify Reset OTP
  async verifyResetOtp(identifier: string, otp: string): Promise<AuthResponse> {
    try {
      const res = await fetch('/api/auth/verify-reset-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, otp }),
      });
      return await res.json();
    } catch {
      return { success: false, error: 'OTP verification failed.' };
    }
  }

  // Reset Password
  async resetPassword(
    resetToken: string,
    newPassword: string,
    confirmPassword: string
  ): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resetToken, newPassword, confirmPassword }),
      });
      return await res.json();
    } catch {
      return { success: false, error: 'Failed to reset password.' };
    }
  }

  // Resend OTP
  async resendOtp(identifier: string): Promise<{ success: boolean; message?: string; error?: string; devOtp?: string }> {
    try {
      const res = await fetch('/api/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier }),
      });
      return await res.json();
    } catch {
      return { success: false, error: 'Could not resend OTP.' };
    }
  }

  // Session storage
  saveSession(token: string, user: AuthUser) {
    localStorage.setItem(LOCAL_STORAGE_TOKEN_KEY, token);
    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(user));
  }

  getCurrentUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_USER_KEY) || localStorage.getItem(LEGACY_USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  logout() {
    localStorage.removeItem(LOCAL_STORAGE_TOKEN_KEY);
    localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
    localStorage.removeItem(LEGACY_USER_KEY);
    localStorage.removeItem('freshers_hub_auth_token');
  }
}

export const authClient = new AuthClientService();
