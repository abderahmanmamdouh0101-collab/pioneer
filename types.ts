
export interface SalesRep {
  id: string;
  name: string;
  checkInTime: string;
  checkOutTime: string;
  calls: number;
  meetings: number;
  deals: number;
  revenue: number;
  requests: number;
  leadsToday: number;
  dailyDrink: string;
  baseSalary: number; // الراتب الأساسي
  earnedCommission: number; // العمولة المستحقة
}

export interface MarketingCampaign {
  id: string;
  name: string;
  platform: 'Facebook' | 'Instagram' | 'Google' | 'Snapchat' | 'TikTok' | 'Other';
  totalSpend: number;
  todaySpend: number;
  totalLeads: number;
  todayLeads: number;
  totalQualifiedLeads: number;
  todayQualifiedLeads: number;
  meetings: number;
  salesCount: number;
  reservations: number;
  startDate: string;
}

export interface ExternalCollection {
  id: string;
  developerName: string;
  amount: number;
  collectionDate: string;
}

export interface ExpenseItem {
  id: string;
  category: 'مرتبات' | 'تسويق' | 'بوفيه (أوفيس)' | 'فواتير (كهرباء/مياه)' | 'ضرائب' | 'إيجار' | 'إنترنت وخطوط' | 'أخرى';
  amount: number;
  details: string; // تفاصيل المصروف
}

export interface Financials {
  cashInHand: number;
  externalCollections: ExternalCollection[];
  expenses: ExpenseItem[];
}

export type ViewType = 'OVERVIEW' | 'SALES' | 'MARKETING' | 'FINANCE' | 'UPDATE';
