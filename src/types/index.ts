export type ApiList<T> = T[] | { data?: T[]; items?: T[]; total?: number };

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role?: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface UserRecord {
  id: number;
  name: string;
  email: string;
  phone?: string;
  status?: string;
  balance?: number;
  wallet_balance?: number;
  captcha_access_enabled?: boolean;
  captcha_limit_per_day?: number;
  created_at?: string;
}

export interface WithdrawalRecord {
  id: number;
  user?: UserRecord;
  user_id?: number;
  amount: number;
  method?: string;
  account_number?: string;
  status?: string;
  notes?: string;
  created_at?: string;
}

export interface VerificationRecord {
  id: number;
  user?: UserRecord;
  full_name?: string;
  document_type?: string;
  document_number?: string;
  notes?: string;
  status?: string;
  created_at?: string;
}

export interface CaptchaTask {
  id: number;
  title: string;
  description?: string;
  reward?: number;
  status?: string;
  instructions?: string;
  expected_answer?: string;
  created_at?: string;
}

export interface ChatConversation {
  id?: number;
  user_id?: number;
  name?: string;
  subject?: string;
  message?: string;
  unread_count?: number;
  created_at?: string;
}

export interface ChatMessage {
  id?: number;
  user_id?: number;
  sender_type?: string;
  message?: string;
  created_at?: string;
}

export interface TransactionRecord {
  id: number;
  user?: UserRecord;
  user_id?: number;
  type?: string;
  source?: string;
  amount?: number;
  status?: string;
  description?: string;
  created_at?: string;
}

export interface ContentRecord {
  id: number;
  key?: string;
  title?: string;
  content?: string;
  type?: string;
  status?: string;
  updated_at?: string;
}

export interface NotificationRecord {
  id: number;
  title?: string;
  message?: string;
  status?: string;
  read_at?: string | null;
  created_at?: string;
}
