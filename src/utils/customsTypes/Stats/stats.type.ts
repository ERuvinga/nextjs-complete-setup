// Datas types for Statistics

import { ActivityLog } from '../Logs/logs.type';

// ─────────────────────────────────────────────
//  1. STRUCTURE DASHBOARD
// ─────────────────────────────────────────────

export interface PercentageValue {
  value: number;
  percentage: number;
}

//  KPI TYPES

export interface DashboardKpiItem {
  value: number;
  lastWeek: number;
  lastWeekPercentage: number;
}
export interface DashboardKpis {
  totalshops: DashboardKpiItem;
  totalAgents: DashboardKpiItem;
  totalConversations: DashboardKpiItem;
  totalRecoveredCarts: DashboardKpiItem;
}

//Shops KPIS
export interface shopsKpis {
  totalshops: DashboardKpiItem;
  demosShops: DashboardKpiItem;
  ActivesShops: DashboardKpiItem;
  withErrorShops: DashboardKpiItem;
}

//  INTERACTIONS (Graph Area)
export interface InteractionStat {
  date: string; // "Lun", "Mar", etc.
  count: number; // nombre d'interactions du jour
}

//  TOP AGENTS
export interface TopAgentStats {
  agentId: string;
  agentName: string;
  avatar: string;
  totalInteractions: PercentageValue;
  totalRelances: PercentageValue;
  totalConversations: PercentageValue;
  shopsHandled: number;
  lastActiveAt: string; // ISO date
}
//Dashboard Datas
export interface DashboardData {
  kpis: DashboardKpis;
  interactionsStats: {
    total: number;
    data: { date: string; count: number }[];
  }[]; // Intractions Datas Founded
  formatterInteractions: InteractionStat[];
  topAgents: TopAgentStats[];
  recentActivities: ActivityLog[];
}

// Shops Kpis datas
export interface ShopKpisData {
  kpis: shopsKpis;
}
