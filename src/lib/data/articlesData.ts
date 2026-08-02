export interface ArticlePost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: 'viral-images' | 'unique-prompts' | 'ai-reviews';
  categoryLabel: string;
  coverImage: string;
  date: string;
  readTime: string;
  prompts: {
    title: string;
    text: string;
    imagePrompt?: string;
  }[];
  contentMarkdown: string;
}

export const ARTICLES: ArticlePost[] = [
  {
    id: 'art-1',
    slug: 'mk-edit',
    title: 'MK Edit Website Review 2026 | MK Edit Prompts',
    excerpt: 'Complete review of MK Edit photo editing prompts for ChatGPT and Gemini. Learn how to create viral aesthetic photo edits with step-by-step prompts.',
    category: 'ai-reviews',
    categoryLabel: '🤖 AI Reviews',
    coverImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
    date: 'July 20, 2026',
    readTime: '4 min read',
    prompts: [
      {
        title: 'MK Edit Cyberpunk Aesthetic Photo Prompt',
        text: 'A hyper-realistic cinematic photo edit of a boy standing under a starry neon sky with glowing cyan galaxy reflections in the background. High contrast, film grain texture, wearing black denim jacket and dark sunglasses, 8k quality --v 6.0'
      }
    ],
    contentMarkdown: `MK Edit has become one of the most searched AI photo editing techniques for Gemini and ChatGPT in 2026. In this guide, we break down how to generate ultra-realistic portrait edits.`
  },
  {
    id: 'art-2',
    slug: 'gemini-ai-prompts-for-kids',
    title: '7 Best Gemini AI Prompts for Kids (Gemini & ChatGPT)',
    excerpt: 'Discover the top 7 cute and creative Gemini AI photo prompts for kids, 3D animated character styles, and cartoon avatar edits.',
    category: 'unique-prompts',
    categoryLabel: '✨ Unique Prompts',
    coverImage: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1200&q=80',
    date: 'July 19, 2026',
    readTime: '5 min read',
    prompts: [
      {
        title: '3D Pixar-Style Kid Superhero Prompt',
        text: 'A cute 3D Pixar animated style illustration of a 5-year-old child wearing a red superhero cape, standing heroically on a colorful playground, sunny bright lighting, 8k resolution octane render'
      }
    ],
    contentMarkdown: `Generating cute, safe, and imaginative AI photos for children is easy with Google Gemini and ChatGPT.`
  },
  {
    id: 'art-3',
    slug: 'prompt-seen-romantic-couple',
    title: '5 Prompt Seen Romantic Couple 2026 (ChatGPT & Gemini)',
    excerpt: 'Get the latest viral Prompt Seen romantic couple photo prompts for rainy sunset walks, cafe dates, and aesthetic photo edits.',
    category: 'viral-images',
    categoryLabel: '🔥 Viral Images',
    coverImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    date: 'July 18, 2026',
    readTime: '6 min read',
    prompts: [
      {
        title: 'Rainy Sunset Cafe Romantic Couple Prompt',
        text: 'Ultra-realistic cinematic photograph of a young romantic couple laughing together sitting at an outdoor rainy Parisian cafe at golden hour sunset. Reflections on wet street pavement, 85mm lens, 8k --ar 16:9'
      }
    ],
    contentMarkdown: `Romantic couple AI prompts are currently trending across Instagram Reels and Pinterest.`
  },
  {
    id: 'art-4',
    slug: 'instagram-user-photo-prompt',
    title: 'Viral Instagram User Photo Prompt (ChatGPT & Gemini) 2026',
    excerpt: 'Create viral 3D Instagram profile avatar photos with your custom username written in neon text.',
    category: 'viral-images',
    categoryLabel: '🔥 Viral Images',
    coverImage: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80',
    date: 'July 17, 2026',
    readTime: '4 min read',
    prompts: [
      {
        title: '3D Instagram Logo & Username Avatar Prompt',
        text: '3D realistic illustration of a young man sitting casually on top of a 3D Instagram logo, wearing a black hoodie, background with glowing neon sign of username "@PromptSeenOfficial", 8k --v 6.0'
      }
    ],
    contentMarkdown: `This 3D Instagram profile avatar prompt has garnered millions of views across social media.`
  },
  {
    id: 'art-5',
    slug: 'rath-yatra-ai-photo-prompts',
    title: 'Rath Yatra AI Photo Prompts (July 2026)',
    excerpt: 'High quality festive Rath Yatra AI photo prompts for generating Lord Jagannath chariot procession imagery.',
    category: 'unique-prompts',
    categoryLabel: '✨ Unique Prompts',
    coverImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80',
    date: 'July 15, 2026',
    readTime: '3 min read',
    prompts: [
      {
        title: 'Festive Rath Yatra Chariot Procession Prompt',
        text: 'Ultra-realistic photography of a grand Rath Yatra festival chariot procession, vibrant marigold flower decorations, golden sunlight, enthusiastic crowd, 8k resolution'
      }
    ],
    contentMarkdown: `Celebrate Rath Yatra with authentic, detailed AI photo prompts.`
  },
  {
    id: 'art-6',
    slug: 'ai-saree-photo-prompts',
    title: '5 Best AI Saree Photo Prompts for ChatGPT & Gemini',
    excerpt: 'Generate elegant traditional Indian saree photos with silk textures, temple backgrounds, and aesthetic lighting.',
    category: 'unique-prompts',
    categoryLabel: '✨ Unique Prompts',
    coverImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
    date: 'July 14, 2026',
    readTime: '5 min read',
    prompts: [
      {
        title: 'Kanjivaram Silk Saree Aesthetic Portrait Prompt',
        text: 'A majestic realistic portrait of a beautiful woman wearing a royal maroon Kanjivaram silk saree with golden zari borders, standing near a lotus pond in golden hour light, 8k portrait'
      }
    ],
    contentMarkdown: `Traditional saree AI photo editing prompts give stunning photorealistic outputs in ChatGPT and Gemini.`
  },
  {
    id: 'art-7',
    slug: 'blossom-beauty-portrait-prompt-for-girls',
    title: '3 Best Blossom Beauty Portrait Prompt For Girls 2026',
    excerpt: 'Enchanting floral beauty portrait prompts with floating cherry blossom petals and dreamy soft lighting.',
    category: 'unique-prompts',
    categoryLabel: '✨ Unique Prompts',
    coverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
    date: 'July 13, 2026',
    readTime: '4 min read',
    prompts: [
      {
        title: 'Cherry Blossom Floral Beauty Portrait Prompt',
        text: 'Close-up beauty portrait of a girl surrounded by floating pink cherry blossom petals, pastel diffused lighting, natural skin texture, silk gown, Hasselblad 85mm lens --ar 4:5'
      }
    ],
    contentMarkdown: `Floral blossom beauty portraits are ideal for profile pictures and aesthetic wallpapers.`
  },
  {
    id: 'art-8',
    slug: 'south-indian-girl-photo-prompts-for-chatgpt-gemini',
    title: '5 Best South Indian Girl Photo Prompts for ChatGPT & Gemini',
    excerpt: 'Create authentic South Indian traditional girl photos with jasmine flowers, temple architecture, and warm tones.',
    category: 'unique-prompts',
    categoryLabel: '✨ Unique Prompts',
    coverImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
    date: 'July 12, 2026',
    readTime: '5 min read',
    prompts: [
      {
        title: 'Traditional South Indian Temple Portrait Prompt',
        text: 'Realistic portrait of a South Indian girl wearing a traditional Half-Saree with fresh jasmine flowers in her hair, standing against an ancient Dravidian temple pillar at sunrise, 8k resolution'
      }
    ],
    contentMarkdown: `Explore South Indian traditional aesthetic prompts for Gemini and ChatGPT.`
  },
  {
    id: 'art-9',
    slug: 'chatgpt-prompt-for-photo-editing',
    title: '3 Best ChatGPT Prompt for Photo Editing 2026',
    excerpt: 'Master photo editing in ChatGPT with advanced color grading, lighting adjustment, and background swap prompts.',
    category: 'ai-reviews',
    categoryLabel: '🤖 AI Reviews',
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80',
    date: 'July 11, 2026',
    readTime: '4 min read',
    prompts: [
      {
        title: 'Cinematic Moody Color Grade Prompt',
        text: 'Apply a moody teal and orange color grade to this portrait, enhance shadow depth, add subtle atmospheric fog, and sharpen focal details while maintaining natural skin tone'
      }
    ],
    contentMarkdown: `ChatGPT's multimodal image features allow direct photo editing instructions.`
  },
  {
    id: 'art-10',
    slug: 'trending-gemini-prompt',
    title: '5 Trending Gemini Prompt for Ultra-Realistic Editing 2026',
    excerpt: 'Top trending Google Gemini AI prompts for hyper-realistic face retouching, lighting enhancements, and high-definition photography.',
    category: 'viral-images',
    categoryLabel: '🔥 Viral Images',
    coverImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80',
    date: 'July 8, 2026',
    readTime: '5 min read',
    prompts: [
      {
        title: 'Gemini Ultra-Realistic Studio Lighting Edit Prompt',
        text: 'Enhance this photo into a 8k studio beauty portrait with key lighting, fill reflection, ultra-realistic skin micro-texture, and dramatic contrast balance'
      }
    ],
    contentMarkdown: `Google Gemini 1.5 Pro image editing capabilities are leading the AI photo editing trend in 2026.`
  }
];
