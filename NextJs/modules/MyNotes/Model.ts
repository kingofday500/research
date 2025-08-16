export type ListNote = {
  id: string;
  description: string;
  entityId: string;
  createdAt: string;
  icon: string;
  entityType: string;
  title: string;
  pageUrl: string;
  alt: string;
};
export type UserNoteType = {
  entityId: string;
  description: string | null;
  entityType: number;
  id?: number;
  userId?: string;
  status?: number;
  createdAt?: string;
} | null;
export type DataModal = {
  more: {
    header: JSX.Element;
    content: JSX.Element;
    footer: string;
  };
  edit: {
    header: JSX.Element;
    content: JSX.Element;
    footer: JSX.Element;
  };
  delete: {
    header: JSX.Element;
    content: string;
    footer: JSX.Element;
  };
};
