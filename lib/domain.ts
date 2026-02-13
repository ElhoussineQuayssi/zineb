export const DIARY_VISIBILITIES = ["shared", "private", "surprise"] as const;
export type DiaryVisibility = (typeof DIARY_VISIBILITIES)[number];

export const WISHLIST_STATUSES = ["pending", "purchased", "canceled"] as const;
export type WishlistStatus = (typeof WISHLIST_STATUSES)[number];

export const BUCKET_STATUSES = ["todo", "done"] as const;
export type BucketStatus = (typeof BUCKET_STATUSES)[number];

export type UUID = string;

export type Space = {
  id: UUID;
  slug: string | null;
  title: string;
  wedding_date: string | null; // YYYY-MM-DD
  created_by: UUID;
  created_at: string; // ISO
};

export type DiaryEntry = {
  id: UUID;
  space_id: UUID;
  author_id: UUID;
  title: string | null;
  content: unknown; // jsonb from editor (TipTap/Slate/etc.)
  mood: string | null;
  visibility: DiaryVisibility;
  unlock_at: string | null;
  voice_note_path: string | null;
  created_at: string;
  updated_at: string;
};

export type WishlistItem = {
  id: UUID;
  space_id: UUID;
  category_id: UUID | null;
  name: string;
  image_path: string | null;
  link: string | null;
  estimated_price: string | null;
  target_amount: string | null;
  current_amount: string;
  status: WishlistStatus;
  notes: string | null;
  created_by: UUID;
  created_at: string;
};

export type Photo = {
  id: UUID;
  space_id: UUID;
  uploaded_by: UUID;
  album_id: UUID | null;
  storage_path: string;
  thumb_path: string | null;
  taken_at: string | null;
  story: string | null;
  created_at: string;
};

