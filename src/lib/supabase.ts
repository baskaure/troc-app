import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type User = {
  id: string;
  email: string;
  display_name: string;
  username: string;
  avatar_url?: string;
  bio?: string;
  city?: string;
  country?: string;
  geo_lat?: number;
  geo_lng?: number;
  languages?: string[];
  rating_avg: number;
  rating_count: number;
  is_verified: boolean;
  role: 'user' | 'moderator' | 'admin';
  created_at: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  sort_order: number;
};

export type Listing = {
  id: string;
  user_id: string;
  type: 'service' | 'product';
  title: string;
  description_offer: string;
  desired_exchange_desc: string;
  desired_categories?: string[];
  desired_tags?: string[];
  mode: 'remote' | 'on_site' | 'both';
  location_lat?: number;
  location_lng?: number;
  estimation_min?: number;
  estimation_max?: number;
  status: 'draft' | 'published' | 'archived' | 'suspended';
  view_count: number;
  created_at: string;
  updated_at: string;
  user?: User;
  media?: ListingMedia[];
};

export type ListingMedia = {
  id: string;
  listing_id: string;
  url: string;
  type: 'image' | 'video' | 'document';
  sort_order: number;
};

export type Proposal = {
  id: string;
  listing_id: string;
  from_user_id: string;
  to_user_id: string;
  message: string;
  offer_payload: any;
  estimation_min?: number;
  estimation_max?: number;
  status: 'pending' | 'countered' | 'accepted' | 'refused' | 'cancelled';
  parent_proposal_id?: string;
  created_at: string;
  updated_at: string;
  from_user?: User;
  to_user?: User;
  listing?: Listing;
};

export type ChatMessage = {
  id: string;
  chat_id: string;
  sender_id: string;
  body: string;
  attachments?: string[];
  read_at?: string;
  created_at: string;
  sender?: User;
};

export type Exchange = {
  id: string;
  contract_id: string;
  status: 'not_started' | 'in_progress' | 'delivered' | 'confirmed' | 'cancelled';
  due_date?: string;
  delivered_at?: string;
  confirmed_at?: string;
  created_at: string;
  updated_at: string;
};

export type Review = {
  id: string;
  exchange_id: string;
  reviewer_id: string;
  reviewee_id: string;
  rating: number;
  comment?: string;
  tags?: string[];
  created_at: string;
  reviewer?: User;
  reviewee?: User;
};
