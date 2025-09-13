export type Tag = {
  name: string;
  color: string;
  created_by_id: number | null;
  id: number;
};

export interface TagBageProps {
  tags?: Tag[];
  canRemove?: boolean;
  tagId?: number;
  size?: string;
}
