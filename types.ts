
export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  category: 'base' | 'design' | 'removal' | 'other';
}

export interface SelectedItem extends ServiceItem {
  quantity: number;
}

export type Category = 'base' | 'design' | 'removal' | 'other';

export const CATEGORY_LABELS: Record<Category, string> = {
  base: '基礎保養/底色',
  design: '設計/造型',
  removal: '卸甲服務',
  other: '其他/加購'
};
