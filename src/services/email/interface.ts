export interface EmailsCount {
  inbox: number;
  starred: number;
  important: number;
  unread: number;
  sent: number;
  drafts: number;
  trash: number;
}

interface EmailAttachment {
  id: string;
  emailId: string;
  filename: string;
  size: number;
  type: string;
  url: string;
}

export interface Email {
  id: string;
  userId: string;
  from: string;
  to: string;
  subject: string;
  body: string;
  isRead: boolean;
  isStarred: boolean;
  isImportant: boolean;
  hasAttachments: boolean;
  attachments: EmailAttachment[];
  labels: string[];
  timestamp: string;
  createdAt: string;
  updatedAt: string;
}
