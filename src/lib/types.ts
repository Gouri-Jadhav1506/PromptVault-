export type AIModelId = 
  | 'chatgpt' 
  | 'claude' 
  | 'midjourney' 
  | 'flux' 
  | 'stable-diffusion' 
  | 'runway' 
  | 'gemini' 
  | 'notion-ai';

export interface AIModel {
  id: AIModelId;
  name: string;
  provider: string;
  badgeColor: string;
  textColor: string;
  borderColor: string;
  iconName: string;
  description: string;
}

export type CategoryId = 
  | 'coding' 
  | 'copywriting' 
  | 'image-generation' 
  | 'ui-ux' 
  | 'marketing' 
  | 'productivity' 
  | 'video-creation' 
  | 'academic'
  | 'viral-images'
  | 'unique-prompts'
  | 'couple-prompts';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  icon: string;
  count: number;
  slug: string;
}

export interface PromptVariable {
  name: string;
  label: string;
  defaultValue?: string;
  placeholder?: string;
}

export interface PromptComment {
  id: string;
  promptId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  content: string;
  createdAt: string;
}

export interface Prompt {
  id: string;
  title: string;
  slug: string;
  description: string;
  promptText: string;
  category: CategoryId;
  model: AIModelId;
  tags: string[];
  author: {
    name: string;
    avatar?: string;
    role?: string;
  };
  variables?: PromptVariable[];
  copiesCount: number;
  favoritesCount: number;
  rating: number;
  reviewsCount: number;
  isFeatured?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  createdAt: string;
  updatedAt: string;
  status: 'approved' | 'pending' | 'rejected';
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  promptIds: string[];
  createdAt: string;
  isPublic: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'user' | 'admin' | 'creator';
  createdAt: string;
}

export interface FilterState {
  searchQuery: string;
  selectedCategory: string;
  selectedModel: string;
  sortBy: 'trending' | 'newest' | 'rating' | 'copies';
  layoutMode: 'grid' | 'list';
}
