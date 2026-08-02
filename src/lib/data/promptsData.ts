import type { Prompt, Category, AIModel } from '../types';

export const AI_MODELS: AIModel[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT (GPT-4o)',
    provider: 'OpenAI',
    badgeColor: 'rgba(16, 185, 129, 0.15)',
    textColor: '#10b981',
    borderColor: 'rgba(16, 185, 129, 0.3)',
    iconName: 'Bot',
    description: 'Advanced reasoning, image editing prompts, conversational tasks, and creative writing.'
  },
  {
    id: 'gemini',
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    badgeColor: 'rgba(59, 130, 246, 0.15)',
    textColor: '#3b82f6',
    borderColor: 'rgba(59, 130, 246, 0.3)',
    iconName: 'Globe',
    description: 'Ultra-realistic image generation prompts, multimodal reasoning, and photo editing.'
  },
  {
    id: 'midjourney',
    name: 'Midjourney v6',
    provider: 'Midjourney',
    badgeColor: 'rgba(99, 102, 241, 0.15)',
    textColor: '#6366f1',
    borderColor: 'rgba(99, 102, 241, 0.3)',
    iconName: 'Image',
    description: 'Photorealistic imagery, cinematic portraits, lighting optics, and artistic styling.'
  },
  {
    id: 'flux',
    name: 'Flux.1 Schnell',
    provider: 'Black Forest Labs',
    badgeColor: 'rgba(6, 182, 212, 0.15)',
    textColor: '#06b6d4',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    iconName: 'Zap',
    description: 'State-of-the-art text-to-image with incredible typography and crisp visual details.'
  },
  {
    id: 'claude',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    badgeColor: 'rgba(245, 158, 11, 0.15)',
    textColor: '#f59e0b',
    borderColor: 'rgba(245, 158, 11, 0.3)',
    iconName: 'Cpu',
    description: 'Nuanced prompt architecture, system instructions, and code generation.'
  },
  {
    id: 'stable-diffusion',
    name: 'Stable Diffusion XL',
    provider: 'Stability AI',
    badgeColor: 'rgba(168, 85, 247, 0.15)',
    textColor: '#a855f7',
    borderColor: 'rgba(168, 85, 247, 0.3)',
    iconName: 'Sparkles',
    description: 'Fine-tunable image generation with LoRA and ControlNet photo editing.'
  }
];

export const CATEGORIES: Category[] = [
  { id: 'viral-images', name: '🔥 Viral Images', description: 'Trending Instagram profile edits, 3D avatars, and viral photo prompts', icon: 'TrendingUp', count: 120, slug: 'viral-images' },
  { id: 'unique-prompts', name: '✨ Unique Prompts', description: 'Ultra-realistic photography, aesthetic portraits, and art edits', icon: 'Sparkles', count: 85, slug: 'unique-prompts' },
  { id: 'couple-prompts', name: '💑 Couple & Aesthetic', description: 'Romantic couple edits, festival portraits, and aesthetic photography', icon: 'Heart', count: 64, slug: 'couple-prompts' },
  { id: 'coding', name: 'Software & Code', description: 'Refactoring, security auditing, and API architecture prompts', icon: 'Code2', count: 48, slug: 'coding' },
  { id: 'copywriting', name: 'Copywriting & Content', description: 'SEO blog articles, high-converting ad copy, and social content', icon: 'PenTool', count: 62, slug: 'copywriting' },
  { id: 'ui-ux', name: 'UI/UX Design', description: 'Design systems, wireframes, component tokens, and UX flows', icon: 'Layout', count: 35, slug: 'ui-ux' }
];

export const INITIAL_PROMPTS: Prompt[] = [
  {
    id: 'prompt-viral-1',
    title: 'Viral Instagram 3D Profile Avatar & Neon Name Edit',
    slug: 'viral-instagram-3d-profile-avatar',
    description: 'Creates a viral 3D realistic male/female avatar sitting on top of an Instagram profile logo with glowing neon text of your custom username.',
    promptText: `Create a 3D realistic illustration of a young [Gender] sitting casually on top of a 3D Instagram logo. The character is wearing [Outfit Style] and modern sneakers. The background features a dark aesthetic room with a glowing neon sign displaying the username "[Username]" in vibrant neon light. Hyper-detailed, 8k resolution, cinematic lighting, octane render --v 6.0`,
    category: 'viral-images',
    model: 'gemini',
    tags: ['Instagram', '3D Avatar', 'Viral Photo Edit', 'Gemini AI', 'Neon Text'],
    author: { name: 'PromptSeen Staff', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', role: 'Prompt Specialist' },
    variables: [
      { name: 'Gender', label: 'Gender / Character', defaultValue: 'boy' },
      { name: 'Outfit Style', label: 'Outfit Style', defaultValue: 'a stylish black hoodie and grey cargo pants' },
      { name: 'Username', label: 'Instagram Username', defaultValue: '@PromptSeenOfficial' }
    ],
    copiesCount: 8420,
    favoritesCount: 2190,
    rating: 4.98,
    reviewsCount: 310,
    isFeatured: true,
    isTrending: true,
    createdAt: '2026-07-24T10:00:00Z',
    updatedAt: '2026-07-24T10:00:00Z',
    status: 'approved'
  },
  {
    id: 'prompt-viral-2',
    title: '5 Prompt Seen Romantic Couple Aesthetic Portrait 2026',
    slug: 'prompt-seen-romantic-couple-portrait',
    description: 'Generates ultra-realistic romantic couple photography with aesthetic warm sunset glow, rainy reflections, and traditional or modern attire.',
    promptText: `Ultra-realistic cinematic photograph of a young romantic couple [Couple Description] sitting together on [Setting/Location] during a warm rainy sunset. Soft bokeh reflections on wet pavement, volumetric golden hour light, wearing [Attire Style], emotional realistic expressions, shot on 85mm f/1.4 lens, 8k resolution, cinematic color grading --ar 16:9`,
    category: 'couple-prompts',
    model: 'chatgpt',
    tags: ['Romantic Couple', 'Aesthetic Photo', 'Golden Hour', 'ChatGPT Image', 'Ultra Realistic'],
    author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80', role: 'Art Director' },
    variables: [
      { name: 'Couple Description', label: 'Couple Description', defaultValue: 'a handsome boy and a beautiful girl laughing happily' },
      { name: 'Setting/Location', label: 'Setting / Location', defaultValue: 'a vintage street cafe in Paris' },
      { name: 'Attire Style', label: 'Attire Style', defaultValue: 'matching beige trench coats and cozy knit scarves' }
    ],
    copiesCount: 6890,
    favoritesCount: 1840,
    rating: 4.94,
    reviewsCount: 245,
    isFeatured: true,
    isTrending: true,
    createdAt: '2026-07-23T14:30:00Z',
    updatedAt: '2026-07-23T14:30:00Z',
    status: 'approved'
  },
  {
    id: 'prompt-viral-3',
    title: 'MK Edit & Instagram Profile Photo Edit (ChatGPT & Gemini)',
    slug: 'mk-edit-instagram-photo-prompt',
    description: 'Trending MK Edit style prompt for ultra-realistic photo retouching, background atmosphere, and social media aesthetic enhancement.',
    promptText: `A hyper-realistic cinematic photo edit of a person standing under a starry night sky with glowing blue galaxy effects in the background. High contrast, film grain texture, wearing [Style], dramatic rim lighting, shot on 50mm portrait lens, 8k quality, trend setting style --v 6.0`,
    category: 'viral-images',
    model: 'gemini',
    tags: ['MK Edit', 'Photo Editing', 'Gemini AI', 'Instagram Edit'],
    author: { name: 'PromptSeen Staff', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', role: 'Content Lead' },
    variables: [
      { name: 'Style', label: 'Clothing Style', defaultValue: 'a black leather denim jacket and dark sunglasses' }
    ],
    copiesCount: 5410,
    favoritesCount: 1320,
    rating: 4.91,
    reviewsCount: 180,
    isFeatured: true,
    isTrending: true,
    createdAt: '2026-07-22T09:15:00Z',
    updatedAt: '2026-07-22T09:15:00Z',
    status: 'approved'
  },
  {
    id: 'prompt-viral-4',
    title: '3 Best Blossom Beauty Portrait Prompt For Girls 2026',
    slug: 'blossom-beauty-portrait-prompt-for-girls',
    description: 'Generates enchanting floral portrait photography with cherry blossom petals falling, soft pastel studio lighting, and elegant fashion styling.',
    promptText: `A breathtaking close-up beauty portrait of a beautiful girl surrounded by floating pink cherry blossom petals. Soft diffused pastel lighting, subtle natural skin texture, glossy lips, wearing a delicate [Outfit Color] gown, dreamy atmosphere, shot on Hasselblad medium format camera --ar 4:5 --style raw`,
    category: 'unique-prompts',
    model: 'midjourney',
    tags: ['Blossom Beauty', 'Portrait Prompt', 'Midjourney v6', 'Fashion Photography'],
    author: { name: 'Sophia Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', role: 'Design Lead' },
    variables: [
      { name: 'Outfit Color', label: 'Outfit Color / Style', defaultValue: 'silk pastel pink floral' }
    ],
    copiesCount: 4120,
    favoritesCount: 1050,
    rating: 4.93,
    reviewsCount: 140,
    isFeatured: false,
    isTrending: true,
    createdAt: '2026-07-21T16:00:00Z',
    updatedAt: '2026-07-21T16:00:00Z',
    status: 'approved'
  },
  {
    id: 'prompt-1',
    title: 'Senior Full-Stack Code Reviewer & Security Auditor',
    slug: 'senior-full-stack-code-reviewer',
    description: 'Transforms ChatGPT or Claude into a rigorous code reviewer that detects memory leaks, security vulnerabilities (OWASP Top 10), and performance bottlenecks.',
    promptText: `Act as a Principal Software Engineer and Security Specialist. Review the following code snippet written in [Programming Language]:

\`\`\`
[Code Snippet]
\`\`\`

Perform a comprehensive review covering:
1. Critical Security Vulnerabilities (OWASP Top 10, sanitization, auth flaws)
2. Performance & Memory Bottlenecks (Big-O complexity, re-render triggers)
3. Code Cleanliness & Best Practices (SOLID principles, DRY, typing)
4. Recommended Refactored Version with inline comments explaining key improvements.`,
    category: 'coding',
    model: 'claude',
    tags: ['Security', 'Refactoring', 'TypeScript', 'Code Quality', 'Clean Code'],
    author: { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', role: 'Staff Engineer' },
    variables: [
      { name: 'Programming Language', label: 'Programming Language', defaultValue: 'TypeScript / React' },
      { name: 'Code Snippet', label: 'Code Snippet', defaultValue: 'const fetchUserData = async (id) => {\n  const res = await fetch(`/api/user/${id}`);\n  return res.json();\n};' }
    ],
    copiesCount: 3420,
    favoritesCount: 890,
    rating: 4.9,
    reviewsCount: 142,
    isFeatured: false,
    isTrending: false,
    createdAt: '2026-07-20T10:00:00Z',
    updatedAt: '2026-07-20T10:00:00Z',
    status: 'approved'
  }
];
