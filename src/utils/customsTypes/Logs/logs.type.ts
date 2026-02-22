// datas types for new Activity Log
export interface ActivityLog {
  _id?: string;
  agentId: string;
  shopId: string;
  type: ActivityType; // Enum : CART_ABANDONED, RELAUNCH_SENT, AUTO_MESSAGE, etc.
  severity: ActivitySeverity; // Enum : info, success, warning, error
  description: string; // Phrase lisible pour l’UI
  designation: string; // designation of activity
  metadata: object; // Client datas
  createdAt: Date;
  shop: {
    shopId: string;
    name: string;
    logo: string;
  };
  agent: {
    agentId: string;
    name: string;
    avatar: string;
  };
}

// Types of Activity
export enum ActivityType {
  CART_ABANDONED = 'CART_ABANDONED',
  CART_RELAUNCH_SENT = 'CART_RELAUNCH_SENT',
  CLIENT_MESSAGE_RECEIVED = 'CLIENT_MESSAGE_RECEIVED',
  AUTO_REPLY_SENT = 'AUTO_REPLY_SENT',
  PROMO_SENT = 'PROMO_SENT',
  ORDER_CREATED = 'ORDER_CREATED',
  ORDER_PAID = 'ORDER_PAID',
  CUSTOMER_HESITATION_DETECTED = 'CUSTOMER_HESITATION_DETECTED',
  WEBHOOK_TRIGGERED = 'WEBHOOK_TRIGGERED',
  OTHER = 'OTHER',
}

// Status ofActivity
export enum ActivitySeverity {
  INFO = 'INFO',
  SUCCESS = 'SUCCESS',
  WARNING = 'WARNING',
  ERROR = 'ERROR',
}
