export type PageRoute =
  | 'home'
  | 'catalogue'
  | 'car'
  | 'product'
  | 'enquiry'
  | 'login'
  | 'checkout'
  | 'success'
  | 'my-enquiries'
  | 'about'
  | 'contact'
  | 'returns'
  | 'privacy'
  | 'terms'
  | 'design-system';

export enum StockStatus {
  InStock = 'in_stock',
  Limited = 'limited',
  OutOfStock = 'out_of_stock',
}

export enum EnquiryStatus {
  New = 'New',
  Contacted = 'Contacted',
  Confirmed = 'Confirmed',
  Closed = 'Closed',
  Cancelled = 'Cancelled',
}

export interface PartVariant {
  id: string;
  label: string;
  skuSuffix: string;
  price: number;
  mrp: number;
}

export interface CarFitment {
  brand: string;
  model: string;
  yearFrom: number;
  yearTo: number;
  trim: string;
}

export interface PartItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  partType: string;
  conditionType: 'New' | 'Used' | 'Repaired';
  condition: string;
  price: number;
  mrp: number;
  stock: StockStatus;
  stockNote: string;
  side?: string;
  warrantyNote: string;
  description: string;
  images: string[];
  fitment: CarFitment[];
  variants?: PartVariant[];
  addedAt: string;
  isLatest?: boolean;
}

export interface SelectedCar {
  brand: string;
  model: string;
  year: string;
}

export interface CatalogueFilters {
  query: string;
  brand: string;
  model: string;
  year: string;
  category: string;
  partType: string;
  condition: string;
  sort: 'latest' | 'price_asc' | 'price_desc' | 'discount_desc';
}

export interface EnquiryLineItem {
  partId: string;
  quantity: number;
  variantId?: string;
  variantLabel?: string;
  unitPrice?: number;
  sku?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  method: 'google' | 'otp';
}

export interface SubmittedEnquiry {
  number: string;
  date: string;
  status: EnquiryStatus;
  customerName: string;
  phone: string;
  carBrand: string;
  carModel: string;
  carYear: string;
  message: string;
  items: {
    partId: string;
    name: string;
    sku: string;
    price: number;
    quantity: number;
    fitLabel: string;
  }[];
  estimatedTotal: number;
}

export interface CarOption {
  brand: string;
  model: string;
  yearsLabel: string;
  years: number[];
  partCount: number;
  image: string;
}

export interface CategoryOption {
  name: string;
  image: string;
  subtitle: string;
}
