/** UNE — notification contracts. Vol 2 §11, Vol 3 §3.11, Vol 5 §2.7. */

export type Channel = 'email' | 'sms' | 'push' | 'whatsapp' | 'in_app' | 'announcement';
export type NotificationStatus = 'queued' | 'sent' | 'delivered' | 'failed';
export type Priority = 'low' | 'normal' | 'high' | 'urgent';
export type Language = 'ur' | 'en' | string;

export interface SendInput {
  recipientId: string;
  templateId: string;
  channel?: Channel;
  priority?: Priority;
  language?: Language;
  eventRef?: string;
  data?: Record<string, unknown>;
}

export interface NotificationPrefsInput {
  channels?: Channel[];
  language?: Language;
  quietHoursStart?: number;
  quietHoursEnd?: number;
}

export interface NotificationRecord {
  id: string;
  recipientId: string;
  channel: Channel;
  templateId: string;
  language: Language;
  priority: Priority;
  status: NotificationStatus;
  eventRef?: string;
  at: string;
}
