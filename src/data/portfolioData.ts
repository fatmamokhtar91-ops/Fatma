import fatmaBrandBanner from '../assets/images/fatma_brand_banner.jpg';
import studioProductionDesk from '../assets/images/studio_production_desk_1795036950460.jpg';
import workVideo1Coffee from '../assets/images/work_video_1_coffee.jpg';
import workVideo2Desserts from '../assets/images/work_video_2_desserts.jpg';
import workVideo3Jam from '../assets/images/work_video_3_jam.jpg';
import workVideo4Bakery from '../assets/images/work_video_4_bakery.jpg';
import workVideo5Perfume from '../assets/images/work_video_5_perfume.jpg';
import workVideo7Dental from '../assets/images/work_video_7_dental.jpg';
import workVideo8Sweets from '../assets/images/work_video_8_sweets.jpg';

export type Language = 'ar' | 'en';

export type PortfolioCategory =
  | 'all'
  | 'products'
  | 'realestate'
  | 'education'
  | 'bakery'
  | 'beauty'
  | 'restaurants'
  | 'stories'
  | 'animation3d'
  | 'reels';

export type EditingTypeId =
  | 'storytelling'
  | 'creative'
  | 'animation3d'
  | 'cinematic'
  | 'ads'
  | 'reels';

export type PortfolioContentType =
  | 'all'
  | 'tiktok-ads'
  | 'brand-identity'
  | 'ugc-content'
  | 'story-content'
  | '3d-animation'
  | 'short-reels';

export interface PortfolioWork {
  id: string;
  editingType: EditingTypeId;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: Record<Language, string>;
  contentTypes: Exclude<PortfolioContentType, 'all'>[];
  contentTypeLabel: Record<Language, string>;
  badge: Record<Language, string>;
  note?: Record<Language, string>;
  title: Record<Language, string>;
  client: Record<Language, string>;
  year: string;
  format: string;
  duration: string;
  platform: string;
  video: string;
  videoFileName: string;
  poster: string;
  externalUrl?: string;
  externalPlatform?: Record<Language, string>;
  imageAlt: Record<Language, string>;
  featured?: boolean;
  summary: Record<Language, string>;
  challenge: Record<Language, string>;
  execution: Record<Language, string>;
  serviceKey: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  deliverables: Record<Language, string[]>;
  turnaround: Record<Language, string>;
  idealFor: Record<Language, string>;
}

export interface WorkflowStep {
  number: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export interface StudioPolicyCard {
  id: string;
  number: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  items: Record<Language, string[]>;
  isProfileCard?: boolean;
}

export interface PackageItem {
  id: string;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  priceNumber: number;
  price: Record<Language, string>;
  period: Record<Language, string>;
  recommended?: boolean;
  features: Record<Language, string[]>;
  turnaround: Record<Language, string>;
}

export interface FaqItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export const IMAGES = {
  brandBanner: fatmaBrandBanner,
  studioDesk: studioProductionDesk,
};

export const STUDIO_INFO = {
  ownerName: {
    ar: 'Fatma | AIGC Creator',
    en: 'Fatma | AIGC Creator',
  },
  email: 'fatma.mokhtar91@gmail.com',
  whatsappDisplay: '01013308014',
  whatsappInternational: '+20 101 330 8014',
  whatsappUrl: 'https://wa.me/201013308014',
  cashInstapayDisplay: '01110082595',
  behanceUrl: 'https://www.behance.net/fatmaomar30',
  behanceHandle: 'fatmaomar30',
  linkedinUrl: 'https://www.linkedin.com/in/fatma-mokhtar-ba65a73b1/',
  linkedinHandle: 'fatma-mokhtar',
  canvaPortfolioUrl: 'https://canva.link/5l456lrneracv88',
  digitalMenuDemoUrl: 'https://restaurant-menu-saas.pages.dev/#/owner/dashboard',
};

export const PROOF_METRICS: { value: string; label: Record<Language, string> }[] = [
  {
    value: '10',
    label: {
      ar: 'عمل في المعرض — إعلانات منتجات وأكل وعقارات وطبي، أنيميشن 3D وسينمائي وتعليمي',
      en: 'works in the gallery — product, food, real estate, clinic, 3D animation, cinematic & educational',
    },
  },
  {
    value: '50%',
    label: {
      ar: 'مقدم حجز لبدء التنفيذ والباقي قبل التسليم النهائي',
      en: 'Booking deposit to start production; balance due before final delivery',
    },
  },
  {
    value: '3',
    label: {
      ar: 'تعديلات مجانية مشمولة بعد الاتفاق النهائي على الفكرة',
      en: 'Free revision rounds included after concept sign-off',
    },
  },
  {
    value: '9:16',
    label: {
      ar: 'إعلانات رأسية مخصصة لريلز وتيك توك وسناب شات',
      en: 'Vertical video commercials tailored for Reels, TikTok & Shorts',
    },
  },
];

export const PORTFOLIO_CONTENT_TYPES: {
  id: PortfolioContentType;
  label: Record<Language, string>;
}[] = [
  { id: 'all', label: { ar: 'جميع الأنواع', en: 'All Types' } },
  { id: 'tiktok-ads', label: { ar: 'إعلانات تيك توك', en: 'TikTok Ads' } },
  { id: 'brand-identity', label: { ar: 'هوية بصرية', en: 'Visual Identity' } },
  { id: 'ugc-content', label: { ar: 'محتوى UGC', en: 'UGC Content' } },
  { id: 'story-content', label: { ar: 'ستوريتلينج', en: 'Storytelling' } },
  { id: '3d-animation', label: { ar: 'أنيميشن 3D', en: '3D Animation' } },
  { id: 'short-reels', label: { ar: 'ريلز', en: 'Reels' } },
];

export const PORTFOLIO_CATEGORIES: { id: PortfolioCategory; label: Record<Language, string> }[] = [
  { id: 'all', label: { ar: 'كل المجالات', en: 'All Sectors' } },
  { id: 'products', label: { ar: 'المنتجات والأغذية', en: 'Products & Food' } },
  { id: 'bakery', label: { ar: 'مخابز وحلويات', en: 'Bakery & Desserts' } },
  { id: 'beauty', label: { ar: 'العطور والجمال', en: 'Fragrance & Beauty' } },
  { id: 'realestate', label: { ar: 'عقارات', en: 'Real Estate' } },
  { id: 'education', label: { ar: 'تعليمي', en: 'Educational' } },
  { id: 'restaurants', label: { ar: 'مطاعم وكافيهات', en: 'Restaurants & Cafes' } },
  { id: 'stories', label: { ar: 'قصص ودراما', en: 'Stories & Drama' } },
  { id: 'animation3d', label: { ar: 'أنيميشن 3D', en: '3D Animation' } },
  { id: 'reels', label: { ar: 'ريلز قصيرة', en: 'Short Reels' } },
];

export interface EditingSection {
  id: EditingTypeId;
  number: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
}

// The portfolio is grouped by type of editing. Order follows Fatma's own list.
export const EDITING_SECTIONS: EditingSection[] = [
  {
    id: 'storytelling',
    number: '01',
    title: { ar: 'قصص (ستوريتلينج)', en: 'Storytelling' },
    subtitle: {
      ar: 'حلقات متسلسلة بمونتاج درامي من سلسلتي «وقعت في حبها» — ترتيب المشاهد، انتقالات، وتوقيت الصوت على الإيقاع.',
      en: 'Serialized drama edits from my own series — scene order, transitions, and sound timed to the beat.',
    },
  },
  {
    id: 'creative',
    number: '02',
    title: { ar: 'مونتاج كرياتيف', en: 'Creative Editing' },
    subtitle: {
      ar: 'مونتاج الفكرة قبل المنتج: قطع وإيقاع وفكرة بصرية بتخلي المشاهد يفتكر الشغل.',
      en: 'Idea-first cutting: rhythm, pacing and a visual concept that makes the piece stick.',
    },
  },
  {
    id: 'animation3d',
    number: '03',
    title: { ar: 'أنيميشن 3D', en: '3D Animation' },
    subtitle: {
      ar: 'مشاهد كرتون 3D من إنتاجي: حركة الشخصيات، إضاءة، ومونتاج على الإيقاع.',
      en: '3D cartoon scenes I produced: character motion, lighting and beat-cut editing.',
    },
  },
  {
    id: 'cinematic',
    number: '04',
    title: { ar: 'سينمائي', en: 'Cinematic' },
    subtitle: {
      ar: 'لقطات مقربة وإضاءة وحركة كاميرا بإحساس الفيلم، جوّه إعلان رأسي قصير.',
      en: 'Close-up framing, lighting and camera movement with a film feel, inside a short vertical ad.',
    },
  },
  {
    id: 'ads',
    number: '05',
    title: { ar: 'إعلانات', en: 'Ads' },
    subtitle: {
      ar: 'إعلانات منتجات وخدمات جاهزة للنشر على السوشيال، بأطوال وأفكار مختلفة.',
      en: 'Product and service commercials ready for social feeds, in different lengths and ideas.',
    },
  },
  {
    id: 'reels',
    number: '06',
    title: { ar: 'ريلز', en: 'Reels' },
    subtitle: {
      ar: 'ريلز قصيرة سريعة: الهوك في أول ثانية، والقفلة في الآخر.',
      en: 'Short, fast reels: hook in the first second, payoff at the end.',
    },
  },
];

export type WorkSectionId =
  | 'product-ads'
  | 'food-ads'
  | 'real-estate'
  | 'clinic-ads'
  | 'animation3d'
  | 'cinematic'
  | 'education'
  | 'tourism'
  | 'reels'
  | 'digital-projects';

export interface WorkSection {
  id: WorkSectionId;
  number: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
}

// The gallery is organised by the type of work itself, in the order Fatma listed them.
export const WORK_SECTIONS: WorkSection[] = [
  {
    id: 'product-ads',
    number: '01',
    title: { ar: 'إعلانات منتجات', en: 'AI Product Ads' },
    subtitle: {
      ar: 'قهوة وعطور: لقطات مقربة، إضاءة، وإيقاع إعلاني قصير.',
      en: 'Coffee and perfume: macro frames, lighting and a short ad rhythm.',
    },
  },
  {
    id: 'food-ads',
    number: '02',
    title: { ar: 'إعلانات أكل ومطاعم', en: 'AI Food & Restaurant Ads' },
    subtitle: {
      ar: 'مخبوزات ومعجنات: شهية ودفء وقصة في نص دقيقة.',
      en: 'Bakery and pastry: appetite, warmth and a story in half a minute.',
    },
  },
  {
    id: 'real-estate',
    number: '03',
    title: { ar: 'إعلانات عقارات', en: 'AI Real Estate Ads' },
    subtitle: {
      ar: 'وحدات ومشاريع سكنية: لقطات واسعة وضوء طبيعي في إعلان رأسي قصير.',
      en: 'Homes and residential projects: wide frames and natural light in a short vertical ad.',
    },
  },
  {
    id: 'clinic-ads',
    number: '04',
    title: { ar: 'إعلانات طبية وعيادات', en: 'Clinic & Medical Ads' },
    subtitle: {
      ar: 'عيادات وخدمات طبية: إضاءة نظيفة ولغة بصرية تبني ثقة.',
      en: 'Clinics and medical services: clean light and a visual language that builds trust.',
    },
  },
  {
    id: 'tourism',
    number: '05',
    title: { ar: 'إعلانات شركات السياحة والسفر', en: 'Travel & Tourism Company Ads' },
    subtitle: {
      ar: 'شركات سياحة وعمرة: لقطات طيران ووجهات، وإيقاع هادي يبيع الرحلة.',
      en: 'Travel and Umrah operators: flight and destination shots with a calm rhythm that sells the trip.',
    },
  },
  {
    id: 'animation3d',
    number: '06',
    title: { ar: 'أنيميشن 3D وشخصيات', en: '3D Animation & Characters' },
    subtitle: {
      ar: 'سلسلة «ماما ولوكا»: شخصيات ثابتة، حركة، وإضاءة كرتون.',
      en: 'The Mama & Luca series: consistent characters, motion and cartoon lighting.',
    },
  },
  {
    id: 'cinematic',
    number: '07',
    title: { ar: 'سينمائي ودراما', en: 'Cinematic & Drama' },
    subtitle: {
      ar: 'مشهد من حلقة «نور اختفت»: ترتيب مشاهد، انتقالات، وتوقيت على الإيقاع.',
      en: 'A scene from the «Nour Disappeared» episode: scene order, transitions and beat timing.',
    },
  },
  {
    id: 'education',
    number: '08',
    title: { ar: 'تعليمي', en: 'Educational' },
    subtitle: {
      ar: 'أفلام تعليمية درامية لمنصات التعليم: قصة تشرح الفكرة.',
      en: 'Drama-style educational films for learning platforms: a story that explains the idea.',
    },
  },
  {
    id: 'reels',
    number: '09',
    title: { ar: 'ريلز قصيرة', en: 'Short Reels' },
    subtitle: {
      ar: 'هوك في أول ثانية، وقفلة في الآخر.',
      en: 'Hook in the first second, payoff at the end.',
    },
  },
  {
    id: 'digital-projects',
    number: '10',
    title: { ar: 'منيو QR وصفحات هبوط', en: 'QR Menus & Landing Pages' },
    subtitle: {
      ar: 'منيو إلكتروني بمسح كود وطلب على واتساب، وصفحات هبوط سريعة على الموبايل.',
      en: 'Scan-to-open menus with WhatsApp ordering, and fast mobile landing pages.',
    },
  },
];

export const WORK_SECTION_MAP: Record<string, WorkSectionId> = {
  'wadi-coffee-ad': 'product-ads',
  'luxury-perfume-ad': 'product-ads',
  'bakery-pastries-ad': 'food-ads',
  'sweets-shop-ad': 'food-ads',
  'real-estate-ad': 'real-estate',
  'dental-clinic-ad': 'clinic-ads',
  'ugc-medical-video': 'clinic-ads',
  'ml-mahshi-war': 'animation3d',
  'love-fell-ep10': 'cinematic',
  'tabea-court-film': 'education',
  'reel-hair-tie': 'reels',
  'reel-travel-sample': 'tourism',
  'reel-travel-aurelia': 'tourism',
};

export interface StudioProject {
  id: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  tag: Record<Language, string>;
  url: string;
  domain: string;
}

// Live products she builds for restaurants and brands. Both menu links are demos, not client restaurants.
export const STUDIO_PROJECTS: StudioProject[] = [
  {
    id: 'menu-abu-khadija',
    title: { ar: 'منيو إلكتروني بمسح كود', en: 'Scan-to-open QR Menu' },
    summary: {
      ar: 'نموذج تجريبي: أصناف بصور وأسعار، بحث، وسلة طلب.',
      en: 'Demo build: photo items, prices, search and a cart.',
    },
    tag: { ar: 'منيو QR · نموذج تجريبي', en: 'QR Menu · Demo' },
    url: 'https://restaurant-menu-saas.pages.dev/#/abu-khadija',
    domain: 'restaurant-menu-saas.pages.dev',
  },
  {
    id: 'menu-home-food',
    title: { ar: 'منيو أكل بيتي مع لوحة تحكم', en: 'Home Food Menu + Owner Dashboard' },
    summary: {
      ar: 'نموذج تجريبي: طلب على واتساب ولوحة تحكم لصاحب المطعم.',
      en: 'Demo build: WhatsApp ordering and an owner dashboard.',
    },
    tag: { ar: 'منيو + لوحة تحكم · نموذج تجريبي', en: 'Menu + Dashboard · Demo' },
    url: 'https://foodmenu-6sh.pages.dev',
    domain: 'foodmenu-6sh.pages.dev',
  },
  {
    id: 'landing-services',
    title: { ar: 'صفحة هبوط للخدمات', en: 'Services Landing Page' },
    summary: {
      ar: 'صفحة واحدة تعرض الخدمات والأسعار وزر واتساب مباشر.',
      en: 'A single page with services, pricing and a direct WhatsApp button.',
    },
    tag: { ar: 'صفحة هبوط', en: 'Landing Page' },
    url: 'https://files.instinct.com/owfs40ox42b4-fatma-aigc-creator',
    domain: 'fatma-aigc-creator',
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'wadi-coffee-ad',
    editingType: 'cinematic',
    category: 'products',
    categoryLabel: { ar: 'منتجات', en: 'Products' },
    contentTypes: ['tiktok-ads', 'brand-identity'],
    contentTypeLabel: { ar: 'إعلانات تيك توك · هوية بصرية', en: 'TikTok Ads · Visual Identity' },
    badge: {
    note: {
      ar: 'سكريبت الإعلان، توليد المشاهد بالذكاء الاصطناعي، ومونتاج على الإيقاع.',
      en: 'Script, AI-generated scenes, and the beat-cut edit.',
    },
      ar: 'عمل عميل · وادي البن',
      en: 'Client Work · Wadi El-Bon',
    },
    title: {
      ar: 'إعلان قهوة — وادي البن البرازيلي',
      en: 'Coffee Commercial — Wadi El-Bon',
    },
    client: { ar: 'وادي البن البرازيلي', en: 'Wadi El-Bon Al-Brazili' },
    year: '2026',
    format: '9:16 Vertical',
    duration: 'AI Ad',
    platform: 'Reels · TikTok · Shorts',
    video: '/videos/video-1.mp4',
    videoFileName: 'video-1.mp4',
    poster: workVideo1Coffee,
    imageAlt: {
      ar: 'لقطة من إعلان قهوة لوادي البن البرازيلي يبرز حبوب البن المحمصة بإضاءة سينمائية',
      en: 'Frame from Wadi El-Bon Al-Brazili coffee commercial showcasing roasted coffee beans in cinematic lighting',
    },
    featured: true,
    summary: {
      ar: 'مشاهد سينمائية مقربة تبرز جودة التحميص ونكهة البن الأصيلة للعرض الرأسي.',
      en: 'Cinematic macro roasting scenes crafted to highlight bean quality for vertical feeds.',
    },
    challenge: {
      ar: 'إبراز جودة حبوب البن المحمصة وروح العلامة التجارية بأسلوب بصري دافئ يلفت انتباه عشاق القهوة من الثانية الأولى.',
      en: 'Highlight the richness of freshly roasted coffee beans and brand craft with an opening visual that captures attention immediately.',
    },
    execution: {
      ar: 'مشاهد مقربة بتفاصيل التحميص وحركة سينمائية ناعمة وإضاءة دافئة مصممة للعرض الرأسي على منصات التواصل.',
      en: 'Executed macro roasting shots, smooth cinematic camera movement, and warm directional lighting calibrated for vertical social feeds.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'bakery-pastries-ad',
    editingType: 'creative',
    category: 'bakery',
    categoryLabel: { ar: 'مخابز وحلويات', en: 'Bakery & Desserts' },
    contentTypes: ['brand-identity', 'ugc-content'],
    contentTypeLabel: { ar: 'هوية بصرية · محتوى UGC', en: 'Visual Identity · UGC Content' },
    badge: { ar: 'نموذج إعلاني', en: 'Ad Sample' },
    note: {
      ar: 'قصة من العجن للتقديم: سكريبت، توليد المشاهد، ومونتاج متدرج.',
      en: 'A story from dough to serve: script, AI-generated scenes, and a staged edit.',
    },
    title: {
      ar: 'إعلان مخبز ومعجنات فاخرة',
      en: 'Bakery & Pastries Story Ad',
    },
    client: { ar: 'نموذج إعلاني بالذكاء الاصطناعي', en: 'AI Commercial Sample' },
    year: '2026',
    format: '9:16 Vertical',
    duration: 'AI Story',
    platform: 'Instagram Reels · TikTok',
    video: '/videos/video-4.mp4',
    videoFileName: 'video-4.mp4',
    poster: workVideo4Bakery,
    imageAlt: {
      ar: 'لقطة من إعلان مخبز ومعجنات فاخرة في عرض تقديمي ذهبي',
      en: 'Frame from the luxury bakery and pastries table-display commercial',
    },
    summary: {
      ar: 'قصة إعلانية بأسلوب عرض فاخر تأخذ المشاهد من التحضير إلى لحظة التقديم.',
      en: 'A narrative commercial guiding viewers from artisan preparation through elegant presentation.',
    },
    challenge: {
      ar: 'بناء قصة قصيرة مترابطة تخلق ارتباطاً عاطفياً بالمخبز وتُشعر المشاهد بدفء الفرن والطزاجة.',
      en: 'Build a cohesive short story that evokes warmth, craftsmanship, and fresh-from-the-oven appeal.',
    },
    execution: {
      ar: 'تسلسل مشاهد متدرج يبدأ من التحضير والعجن وصولاً إلى التقديم النهائي مع مؤثرات صوتية وبصرية متناسقة.',
      en: 'Structured a multi-scene arc from dough preparation to final plating with cohesive sound and color grading.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'sweets-shop-ad',
    editingType: 'ads',
    category: 'bakery',
    categoryLabel: { ar: 'مخابز وحلويات', en: 'Bakery & Desserts' },
    contentTypes: ['tiktok-ads', 'ugc-content'],
    contentTypeLabel: { ar: 'إعلانات تيك توك · محتوى UGC', en: 'TikTok Ads · UGC Content' },
    badge: { ar: 'ريل إعلاني', en: 'Ad Reel' },
    note: {
      ar: 'من العسل اللي بيتقطر على البقلاوة لحد المعروضات: لقطات مقربة بإيقاع سريع يفتح الشهية.',
      en: 'From honey drizzling over baklava to the shop display: macro shots cut at an appetite-first pace.',
    },
    title: { ar: 'إعلان حلويات', en: 'Dessert Shop Ad' },
    client: { ar: 'عمل إعلاني', en: 'Commercial Work' },
    year: '2026',
    format: '9:16 Vertical',
    duration: '0:23',
    platform: 'Reels · TikTok · Stories',
    video: '/videos/sweets-ad.mp4',
    videoFileName: 'sweets-ad.mp4',
    poster: workVideo8Sweets,
    imageAlt: {
      ar: 'لقطة من إعلان حلويات: بقلاوة بالفستق وعسل بيتقطر في محل حلويات',
      en: 'Frame from a dessert shop ad: pistachio baklava with honey drizzling',
    },
    summary: {
      ar: 'إعلان حلويات شرقية يبرز الفستق والعسل وقرمشة العجين في لقطات مقربة جاهزة للريلز والتيك توك.',
      en: 'An oriental sweets commercial highlighting pistachio, honey and pastry crunch in macro shots built for Reels and TikTok.',
    },
    challenge: {
      ar: 'إظهار لمعة العسل وتفاصيل الفستق والقرمشة في لقطات قريبة تشد المشاهد من أول ثانية.',
      en: 'Bring out the honey shine, pistachio detail and crunch in close shots that hook viewers from the first second.',
    },
    execution: {
      ar: 'مونتاج سريع بين لقطات مقربة للحلويات والعسل، بافتتاحية على المنتج قبل ما المشهد يتوسع على المعروضات.',
      en: 'Fast cutting between macro sweets and honey shots, opening on the product before the scene opens up to the display.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'luxury-perfume-ad',
    editingType: 'cinematic',
    category: 'beauty',
    categoryLabel: { ar: 'العطور والجمال', en: 'Fragrance & Beauty' },
    contentTypes: ['brand-identity'],
    contentTypeLabel: { ar: 'هوية بصرية', en: 'Visual Identity' },
    badge: { ar: 'نموذج إعلاني', en: 'Ad Sample' },
    note: {
      ar: 'سكريبت الإعلان، توليد اللقطات، وإضاءة وحركة دخان في المونتاج.',
      en: 'Script, AI-generated shots, and the lighting and smoke work in the edit.',
    },
    title: {
      ar: 'إعلان عطر فاخر — Laurence Gold',
      en: 'Luxury Perfume — Laurence Gold',
    },
    client: { ar: 'نموذج إعلاني بالذكاء الاصطناعي', en: 'AI Commercial Sample' },
    year: '2026',
    format: '9:16 Vertical',
    duration: 'AI Ad',
    platform: 'Instagram · Snapchat · TikTok',
    video: '/videos/video-5.mp4',
    videoFileName: 'video-5.mp4',
    poster: workVideo5Perfume,
    imageAlt: {
      ar: 'لقطة من إعلان عطر Laurence Gold باللونين الأسود والذهبي مع دخان ناعم',
      en: 'Frame from the black-and-gold Laurence Gold perfume commercial with soft smoke motion',
    },
    summary: {
      ar: 'أجواء راقية بالأسود والذهبي مع حركة دخان ناعمة تعكس فخامة الزجاجة العطرية.',
      en: 'Black-and-gold studio atmosphere with fluid smoke motion reflecting luxury fragrance craft.',
    },
    challenge: {
      ar: 'ترجمة الطابع الفخم والغامض للعطر إلى فيديو قصير يليق بعلامات العطور الراقية.',
      en: 'Translate the prestige and mood of a fine fragrance into a sleek vertical commercial.',
    },
    execution: {
      ar: 'تباين لوني بين الأسود والذهبي مع حركة دخان بطيئة وإبراز انعكاسات الزجاجة.',
      en: 'Paired deep obsidian tones and golden rim lighting with fluid smoke movement and bottle reflections.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'love-fell-ep10',
    editingType: 'storytelling',
    category: 'stories',
    categoryLabel: { ar: 'قصص ودراما', en: 'Stories & Drama' },
    contentTypes: ['story-content'],
    contentTypeLabel: { ar: 'ستوريتلينج · دراما', en: 'Storytelling · Drama' },
    badge: { ar: 'من سلسلتي · وقعت في حبها', en: 'My Own Series' },
    note: {
      ar: 'ترتيب المشاهد، الانتقالات، وتوقيت الصوت على الإيقاع.',
      en: 'Scene order, transitions, and sound timed to the beat.',
    },
    title: { ar: 'الحلقة العاشرة — نور اختفت', en: 'Episode 10 — Noor Is Gone' },
    client: { ar: 'سلسلة «وقعت في حبها»', en: 'My series «وقعت في حبها»' },
    year: '2026',
    format: '9:16 Vertical',
    duration: '2:33',
    platform: 'YouTube Shorts',
    video: '',
    videoFileName: '',
    poster: 'https://i.ytimg.com/vi/I2fOewx1A4E/oar2.jpg',
    externalUrl: 'https://youtube.com/shorts/I2fOewx1A4E',
    externalPlatform: { ar: 'شاهد على يوتيوب', en: 'Watch on YouTube' },
    imageAlt: {
      ar: 'لقطة من الحلقة العاشرة من سلسلة وقعت في حبها',
      en: 'Frame from episode ten of the series',
    },
    summary: {
      ar: 'أحدث حلقة: اختفاء نور وقرار أبوها، بمونتاج سريع في اللحظات الحرجة وهدوء في المشاهد العاطفية.',
      en: 'The latest episode: Noor disappears and her father decides, cut fast in the critical beats and quiet in the emotional ones.',
    },
    challenge: {
      ar: 'لمّ خيوط الحكاية كلها في حلقة واحدة من غير ما تفقد الإيقاع.',
      en: 'Pull the whole storyline together in one episode without losing pace.',
    },
    execution: {
      ar: 'تبديل بين مشاهد التوتر والمشاهد العاطفية، وانتقالات بتوصل الإحساس بالخطر.',
      en: 'Alternating tense and emotional scenes, with transitions that carry the sense of danger.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'ml-mahshi-war',
    editingType: 'animation3d',
    category: 'animation3d',
    categoryLabel: { ar: 'أنيميشن 3D', en: '3D Animation' },
    contentTypes: ['3d-animation'],
    contentTypeLabel: { ar: 'أنيميشن 3D · كوميدي', en: '3D Animation · Comedy' },
    badge: { ar: 'ماما ولوكا · 3D', en: 'Mama & Luca · 3D' },
    note: {
      ar: 'اختيار المشاهد، المونتاج الكوميدي، وإضاءة المشهد.',
      en: 'Shot selection, the comedy edit, and the scene lighting.',
    },
    title: { ar: 'أمي وحماتي… والمحشي بقى حرب', en: 'My Mother, My Mother-in-Law… and the Mahshi War' },
    client: { ar: 'سلسلة ماما ولوكا', en: 'Mama & Luca series' },
    year: '2026',
    format: '9:16 Vertical',
    duration: 'Short',
    platform: 'YouTube Shorts',
    video: '',
    videoFileName: '',
    poster: 'https://i.ytimg.com/vi/Lo-PESpg9O0/oar2.jpg',
    externalUrl: 'https://youtube.com/shorts/Lo-PESpg9O0',
    externalPlatform: { ar: 'شاهد على يوتيوب', en: 'Watch on YouTube' },
    imageAlt: {
      ar: 'مشهد كرتون 3D من ماما ولوكا في المطبخ',
      en: '3D cartoon scene of Mama and Luca in the kitchen',
    },
    summary: {
      ar: 'مشهد مطبخ بين الأم والحماتي: تعبيرات كرتون 3D، إيقاع كوميدي، ومونتاج على الضحك.',
      en: 'A kitchen scene between a mother and her mother-in-law: 3D cartoon expressions, comedy rhythm, cut on the laugh.',
    },
    challenge: {
      ar: 'إظهار كوميديا الموقف من غير كلام، بالتعبيرات والحركة.',
      en: 'Sell the comedy without dialogue, through expressions and motion.',
    },
    execution: {
      ar: 'اختيار اللقطات اللي فيها ردود فعل، وقطع على اللحظة الكوميدية، وإضاءة مطبخ دافئة.',
      en: 'Selecting reaction shots, cutting on the comedic beat, and warm kitchen lighting.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'reel-hair-tie',
    editingType: 'reels',
    category: 'reels',
    categoryLabel: { ar: 'ريلز قصيرة', en: 'Short Reels' },
    contentTypes: ['short-reels'],
    contentTypeLabel: { ar: 'ريل · كوميدي', en: 'Reel · Comedy' },
    badge: { ar: 'ريل قصير', en: 'Short Reel' },
    note: {
      ar: 'افتتاحية على اللقطة الأوضح، تقصير المشاهد، وقفلة على الوش.',
      en: 'Opening on the clearest shot, trimming each scene, and closing on the face.',
    },
    title: { ar: 'دورت على التوكة في البيت كله', en: 'Searching the Whole House for the Hair Tie' },
    client: { ar: 'سلسلة ماما ولوكا', en: 'Mama & Luca series' },
    year: '2026',
    format: '9:16 Vertical',
    duration: 'Short',
    platform: 'YouTube Shorts',
    video: '',
    videoFileName: '',
    poster: 'https://i.ytimg.com/vi/9-WZpIb5o7Y/oar2.jpg',
    externalUrl: 'https://youtube.com/shorts/9-WZpIb5o7Y',
    externalPlatform: { ar: 'شاهد على يوتيوب', en: 'Watch on YouTube' },
    imageAlt: {
      ar: 'لقطة من ريل كوميدي قصير عن التوكة',
      en: 'Frame from the short comedy reel about the hair tie',
    },
    summary: {
      ar: 'ريل كوميدي قصير: الهوك في أول ثانية، والقفلة في آخر لقطة من غير أي كلام.',
      en: 'A short comedy reel: hook in the first second, payoff on the last frame, no dialogue.',
    },
    challenge: {
      ar: 'ضحكة في ثواني قليلة من غير حوار.',
      en: 'A laugh in a few seconds, without dialogue.',
    },
    execution: {
      ar: 'افتتاحية على اللقطة الأوضح، تقصير كل مشهد لثانية أو اتنين، وقفلة على الوش.',
      en: 'Opening on the clearest frame, trimming each scene to a second or two, and closing on the face.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'reel-travel-sample',
    editingType: 'reels',
    category: 'reels',
    categoryLabel: { ar: 'ريلز قصيرة', en: 'Short Reels' },
    contentTypes: ['short-reels'],
    contentTypeLabel: { ar: 'ريل · سفريات', en: 'Reel · Travel' },
    badge: { ar: 'نموذج تجريبي', en: 'Sample' },
    note: {
      ar: 'نموذج ريل سفريات: لقطات طيارة ووجهة، وجملة واحدة على الشاشة.',
      en: 'A sample travel reel: aircraft and destination shots with one line on screen.',
    },
    title: { ar: 'ريل سفريات — رحلات عمرة وحج', en: 'Travel Reel — Umrah & Hajj Trips' },
    client: { ar: 'نموذج تجريبي', en: 'Sample' },
    year: '2026',
    format: '9:16 Vertical',
    duration: '0:06',
    platform: 'Reels · TikTok',
    video: '/videos/travel-reel-sample.mp4',
    videoFileName: 'travel-reel-sample.mp4',
    poster: '/images/travel-reel-poster.jpg',
    imageAlt: {
      ar: 'كادر من ريل سفر: وجهة ليلية وجملة «رحلات عمرة وحج»',
      en: 'Frame from a travel reel: a night destination with the line Umrah and Hajj trips',
    },
    summary: {
      ar: 'ريل ٦ ثواني لسفريات: لقطة طيارة في السحاب، بعدها وجهة ليلية، وجملة «رحلات عمرة وحج» بتظهر وتختفي بهدوء.',
      en: 'A six-second travel reel: an aircraft in the clouds, then a night destination, with the line Umrah and Hajj trips fading in and out.',
    },
    challenge: {
      ar: 'إعلان سفريات يبان فاخر في ٦ ثواني من غير ما المشهد يبقى زحمة.',
      en: 'Make a travel ad feel premium in six seconds without crowding the frame.',
    },
    execution: {
      ar: 'لقطة طيارة في السحاب، انتقال هادي لوجهة ليلية، وجملة واحدة بخط عربي تقيل بلون ذهبي بتظهر وتختفي.',
      en: 'Aircraft in clouds, a calm transition to a night destination, and one line in a heavy gold Arabic face fading in and out.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'reel-travel-aurelia',
    editingType: 'reels',
    category: 'reels',
    categoryLabel: { ar: 'ريلز قصيرة', en: 'Short Reels' },
    contentTypes: ['short-reels'],
    contentTypeLabel: { ar: 'ريل · سفر', en: 'Reel · Travel' },
    badge: { ar: 'نموذج تجريبي', en: 'Sample' },
    note: {
      ar: 'نموذج ريل لشركة سفريات: صالة المطار، كابينة الطيارة، والسحاب فوق المسجد الحرام.',
      en: 'A sample travel reel: the airport hall, the cabin, and clouds over the Grand Mosque.',
    },
    title: { ar: 'ريل سفريات — من المطار للحرم', en: 'Travel Reel — Airport to the Haram' },
    client: { ar: 'نموذج تجريبي', en: 'Sample' },
    year: '2026',
    format: '9:16 Vertical',
    duration: '0:08',
    platform: 'Reels · TikTok',
    video: '/videos/travel-reel-aurelia.mp4',
    videoFileName: 'travel-reel-aurelia.mp4',
    poster: '/images/aurelia-travel-poster.jpg',
    imageAlt: {
      ar: 'كادر من ريل سفر: طيارة فوق السحاب عند الغروب',
      en: 'Frame from a travel reel: an aircraft above the clouds at sunset',
    },
    summary: {
      ar: 'ريل ١٠ ثواني لسفريات: من صالة المطار للكابينة، وبعدها لقطة جوية فوق المسجد الحرام.',
      en: 'A ten-second travel reel: from the airport hall to the cabin, then an aerial shot over the Grand Mosque.',
    },
    challenge: {
      ar: 'توصيل إحساس الرحلة الفاخرة في ١٠ ثواني من غير ما اللقطات تبقى إعلان مزدحم.',
      en: 'Carry a premium travel feel in ten seconds without turning it into a crowded ad.',
    },
    execution: {
      ar: 'لقطات مرتبة من الأوسع للأقرب: الصالة، الكابينة، السحاب، والوجهة — بإيقاع هادي وموسيقى خفيفة.',
      en: 'Shots ordered from widest to closest: the hall, the cabin, the clouds and the destination, on a calm rhythm.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'real-estate-ad',
    editingType: 'ads',
    category: 'realestate',
    categoryLabel: { ar: 'عقارات', en: 'Real Estate' },
    contentTypes: ['tiktok-ads'],
    contentTypeLabel: { ar: 'إعلان عقارات', en: 'Real Estate Ad' },
    badge: { ar: 'نموذج إعلاني', en: 'Ad Sample' },
    note: {
      ar: 'سكريبت ٢٠ ثانية، توليد اللقطات، ومونتاج على الموسيقى.',
      en: 'A 20-second script, AI-generated shots, and a music-cut edit.',
    },
    title: { ar: 'إعلان عقاري بالذكاء الاصطناعي (9:16)', en: 'AI Real Estate Ad (9:16)' },
    client: { ar: 'نموذج إعلاني بالذكاء الاصطناعي', en: 'AI Commercial Sample' },
    year: '2026',
    format: '9:16 Vertical',
    duration: '0:20',
    platform: 'Reels · TikTok · Snapchat',
    video: '/videos/real-estate-ad.mp4',
    videoFileName: 'real-estate-ad.mp4',
    poster: '/images/real-estate-poster.jpg',
    imageAlt: {
      ar: 'لقطة من إعلان عقاري رأسي بالذكاء الاصطناعي',
      en: 'Frame from a vertical AI real-estate ad',
    },
    summary: {
      ar: 'إعلان رأسي ٢٠ ثانية لوحدة سكنية: لقطات واسعة، ضوء طبيعي، وإيقاع سريع يوصّل المساحة والإحساس.',
      en: 'A 20-second vertical ad for a residential unit: wide frames, natural light and a fast rhythm that sells space and feel.',
    },
    challenge: {
      ar: 'إظهار المساحة والموقع في ٢٠ ثانية من غير زحمة لقطات.',
      en: 'Show space and location in 20 seconds without crowding the frame.',
    },
    execution: {
      ar: 'لقطات واسعة تبدأ من الواجهة وتدخل على المساحات، مع حركة كاميرا هادية وتوقيت على الموسيقى.',
      en: 'Wide frames moving from the facade into the interiors, calm camera motion cut to the music.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'ugc-medical-video',
    editingType: 'ads',
    category: 'products',
    categoryLabel: { ar: 'إعلان خدمي', en: 'Service Ad' },
    contentTypes: ['ugc-content'],
    contentTypeLabel: { ar: 'فيديو UGC', en: 'UGC Video' },
    badge: { ar: 'عمل عميل · ColiSense', en: 'Client Work · ColiSense' },
    note: {
      ar: 'فيديو UGC كامل: سكريبت، إعداد المشاهد، ومونتاج مع كابشن — من اللابتوب للدكتور للجهاز والتطبيق.',
      en: 'Full UGC video: script, scene setup, and an edit with on-screen captions — laptop, doctor, device and app.',
    },
    title: { ar: 'فيديو UGC طبي — من الأعراض للتطبيق', en: 'UGC Video — From Symptoms to the App' },
    client: { ar: 'ColiSense', en: 'ColiSense' },
    year: '2026',
    format: '9:16 Vertical',
    duration: '1:03',
    platform: 'TikTok · Reels',
    video: '/videos/ugc-medical-full.mp4',
    videoFileName: 'ugc-medical-full.mp4',
    poster: '/images/ugc-medical-poster.jpg',
    imageAlt: {
      ar: 'لقطة من فيديو UGC طبي — دكتور بيعرض الجهاز لمريض في العيادة',
      en: 'Frame from a medical UGC video — a doctor showing the device to a patient in the clinic',
    },
    summary: {
      ar: 'فيديو UGC كامل بأسلوب حديث الشخص نفسه: راجل بيشتكي من وجع المعدة، الدكتور بيفهمه المشكلة، وبعدين بيظهر الجهاز والتطبيق اللي بيراقب الأعراض.',
      en: 'A full UGC-style video with people talking straight to camera: a man describes stomach pain, the doctor walks him through it, then the device and the app that tracks symptoms appear.',
    },
    challenge: {
      ar: 'إعلان خدمي يبان طبيعي مش إعلان.',
      en: 'A service ad that feels like a real person, not an ad.',
    },
    execution: {
      ar: 'سكريبت وإعداد المشاهد (بيت، عيادة، لقطات المنتج)، إضاءة، ومونتاج بكابشن على الشاشة وكارت نهاية.',
      en: 'Script and scene setup (home, clinic, product shots), lighting, and an edit with on-screen captions and an end card.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'tabea-court-film',
    editingType: 'cinematic',
    category: 'education',
    categoryLabel: { ar: 'تعليمي', en: 'Educational' },
    contentTypes: ['story-content'],
    contentTypeLabel: { ar: 'فيلم تعليمي', en: 'Educational Film' },
    badge: { ar: 'منصة تابع · تعليمي', en: 'Tabea Platform · Educational' },
    note: {
      ar: 'فكرة وسكريبت الفيلم، توليد المشاهد، والمونتاج والصوت.',
      en: 'Concept and script, AI-generated scenes, and the edit and sound.',
    },
    title: { ar: 'برومو منصة «تابع» التعليمية — فيلم المحكمة', en: 'Educational Platform Promo — Tabea' },
    client: { ar: 'منصة «تابع» التعليمية', en: 'Tabea educational platform' },
    year: '2026',
    format: '9:16 Vertical',
    duration: '3:20',
    platform: 'YouTube · Facebook',
    video: '/videos/tabea-court-film.mp4',
    videoFileName: 'tabea-court-film.mp4',
    poster: '/images/tabea-poster.jpg',
    imageAlt: {
      ar: 'لقطة من فيلم المحكمة التعليمي — منصة تابع',
      en: 'Frame from the court-themed educational film — Tabea platform',
    },
    summary: {
      ar: 'فيلم تعليمي درامي عن جلسة محكمة: مشاهد تمثيلية وقصة بتشرح فكرة قانونية بطريقة تتفرج لآخرها.',
      en: 'A drama-style educational film set in a courtroom: acted scenes and a story that explains a legal idea to the end.',
    },
    challenge: {
      ar: 'شرح فكرة قانونية في فيلم يتفرج من غير ملل.',
      en: 'Explain a legal idea inside a film people finish watching.',
    },
    execution: {
      ar: 'كتابة الفكرة والسكريبت، توليد المشاهد، وترتيب القصة على المونتاج مع الصوت.',
      en: 'Concept and script, scene generation, and story ordering in the edit with sound.',
    },
    serviceKey: 'ai-commercials',
  },
  {
    id: 'dental-clinic-ad',
    editingType: 'ads',
    category: 'products',
    categoryLabel: { ar: 'إعلان خدمي', en: 'Service Ad' },
    contentTypes: ['tiktok-ads'],
    contentTypeLabel: { ar: 'فيديو طبي · إعلان', en: 'Medical Video · Ad' },
    badge: { ar: 'عمل عميل · عيادة أسنان', en: 'Client Work · Dental Clinic' },
    note: {
      ar: 'سكريبت وإعداد، توليد المشاهد، ومونتاج بإضاءة طبية نظيفة.',
      en: 'Script and setup, AI-generated scenes, and an edit with clean medical lighting.',
    },
    title: { ar: 'إعلان عيادة أسنان — فيديو طبي', en: 'Dental Clinic Ad — Medical Video' },
    client: { ar: 'عيادة أسنان', en: 'Dental clinic' },
    year: '2026',
    format: '9:16 Vertical',
    duration: '0:21',
    platform: 'Reels · TikTok',
    video: '/videos/dental-clinic-ad.mp4',
    videoFileName: 'dental-clinic-ad.mp4',
    poster: '/images/dental-poster.jpg',
    externalUrl: 'https://www.behance.net/gallery/256753527/Dental-Clinic-Social-Media-Campaign',
    externalPlatform: { ar: 'شاهدي على Behance', en: 'Watch on Behance' },
    imageAlt: {
      ar: 'لقطة من إعلان عيادة أسنان بإضاءة طبية ناعمة',
      en: 'Frame from a dental clinic ad with soft medical lighting',
    },
    summary: {
      ar: 'إعلان رأسي لعيادة أسنان: طبيب ومريض في عيادة حديثة، ألوان أبيض وأزرق، وإضاءة طبية ناعمة.',
      en: 'A vertical dental clinic ad: dentist and patient in a modern clinic, white and blue palette, soft medical lighting.',
    },
    challenge: {
      ar: 'إعلان خدمي يبني ثقة من غير ما يبان إعلان.',
      en: 'A service ad that builds trust without feeling like an ad.',
    },
    execution: {
      ar: 'لقطات هادية وحركة كاميرا ناعمة وإضاءة طبية نظيفة، مع مساحة لنص الإعلان في الآخر.',
      en: 'Calm framing, smooth camera movement and clean medical lighting, with space left for the ad copy.',
    },
    serviceKey: 'ai-commercials',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-commercials',
    number: '01.',
    title: {
      ar: 'إعلانات فيديو بالذكاء الاصطناعي',
      en: 'AI Video Commercials',
    },
    summary: {
      ar: 'فكرة وسيناريو ومشاهد AI وتعليق صوتي ومونتاج وحركة إعلانية مصممة خصيصاً لإبراز المنتج وزيادة التفاعل على منصات التواصل.',
      en: 'End-to-end concepting, direct-response scripting, AI scene generation, crisp voiceover, and commercial motion editing built for paid social.',
    },
    deliverables: {
      ar: [
        'فيديو إعلاني رئيسي بدقة 4K بمقاسات متعددة (9:16 و 16:9)',
        '3 نسخ مختلفة لأول 3 ثوانٍ (Visual Hooks) لاختبار الأداء الإعلاني',
        'تصميم صوتي احترافي وتعليق صوتي متقن باللهجة المطلوبة',
        'ملفات جاهزة مباشرة للإطلاق على ميتا وتيك توك وسناب شات',
      ],
      en: [
        'Primary 4K commercial edit formatted for 9:16, 16:9, and 4:5',
        'Three distinct 3-second visual hooks for paid media split testing',
        'Bespoke sound design and studio-grade Arabic or English voiceover',
        'Ad-ready exports calibrated for Meta, TikTok, and Snapchat',
      ],
    },
    turnaround: { ar: 'من 3 إلى 5 أيام عمل', en: '3 to 5 business days' },
    idealFor: {
      ar: 'العطور، مستحضرات التجميل، المتاجر الإلكترونية، وإطلاق المنتجات الجديدة',
      en: 'Fragrance, beauty, e-commerce brands, and flagship product launches',
    },
  },
  {
    id: 'digital-menu',
    number: '02.',
    title: {
      ar: 'منيو إلكتروني للمطاعم',
      en: 'Digital Restaurant Menus & QR',
    },
    summary: {
      ar: 'منيو رقمي بتصميم متجاوب وروابط QR لعرض الأصناف بسهولة وسرعة على الهاتف مع إبراز صور الأطباق والأسعار بوضوح.',
      en: 'Responsive digital menus with custom QR links that showcase dishes, pricing, and categories effortlessly on every mobile screen.',
    },
    deliverables: {
      ar: [
        'منيو إلكتروني سريع ومتجاوب بالكامل مع شاشات الهواتف',
        'توليد رموز QR عالية الدقة جاهزة للطباعة على الطاولات',
        'تنظيم الأقسام والأطباق والأسعار مع سهولة التحديث المستمر',
        'تحسين صور الأطباق لتظهر بأشهى شكل وأسرع تحميل',
      ],
      en: [
        'Fast, mobile-first digital menu interface tailored to your brand',
        'Print-ready high-resolution QR codes for tables and packaging',
        'Structured dish categories, modifiers, and easy price updates',
        'Curated food photography retouching for fast mobile loading',
      ],
    },
    turnaround: { ar: '48 إلى 72 ساعة', en: '48 to 72 hours' },
    idealFor: {
      ar: 'المطاعم، الكافيهات المختصة، ومشاريع الضيافة الحديثة',
      en: 'Restaurants, specialty cafes, bakeries, and hospitality venues',
    },
  },
  {
    id: 'web-design',
    number: '03.',
    title: {
      ar: 'تصميم المواقع وصفحات الهبوط',
      en: 'Websites & High-Converting Landing Pages',
    },
    summary: {
      ar: 'مواقع تعريفية وصفحات هبوط منظمة ومتوافقة مع الهاتف، تركز على وضوح الرسالة التسويقية وتحويل الزوار إلى عملاء فعليين.',
      en: 'Structured corporate websites and mobile-optimized landing pages designed around clear messaging hierarchy and measurable lead conversion.',
    },
    deliverables: {
      ar: [
        'تصميم واجهة احترافية متوافقة مع الهواتف والأجهزة اللوحية',
        'هيكلة واضحة للمحتوى وأزرار الدعوة لاتخاذ إجراء (CTA)',
        'ربط نماذج التواصل والواتساب ووسائل التواصل الاجتماعي',
        'سرعة تحميل عالية وتجربة مستخدم مريحة وخالية من التعقيد',
      ],
      en: [
        'Responsive UI design calibrated across mobile and desktop viewports',
        'Clear information architecture and conversion-focused CTAs',
        'Integrated contact forms, WhatsApp routing, and social links',
        'Lightweight performance and clean typographic hierarchy',
      ],
    },
    turnaround: { ar: 'من 4 إلى 7 أيام عمل', en: '4 to 7 business days' },
    idealFor: {
      ar: 'الشركات الناشئة، مقدمي الخدمات، والحملات الإعلانية الموجهة',
      en: 'Service businesses, startups, and paid-traffic campaign funnels',
    },
  },
  {
    id: 'digital-products',
    number: '04.',
    title: {
      ar: 'المنتجات الرقمية والكتب',
      en: 'Digital Products & Illustrated Books',
    },
    summary: {
      ar: 'كتب إلكترونية وأدلة رقمية وكتب أطفال مصورة وتجهيز ملفات النشر الاحترافية بأسلوب بصري متناسق وجاهز للبيع أو الطباعة.',
      en: 'E-books, digital guides, and illustrated children’s books formatted with cohesive art direction and ready for digital release or print.',
    },
    deliverables: {
      ar: [
        'تصميم داخلي منظم وغلاف احترافي يعكس موضوع الكتاب أو الدليل',
        'توليد وتنسيق الرسومات التوضيحية المتناسقة لكتب الأطفال',
        'تجهيز ملفات PDF تفاعلية ونسخ عالية الدقة للطباعة والنشر',
        'صور ترويجية للمنتج الرقمي لعرضه في المتجر الإلكتروني',
      ],
      en: [
        'Editorial interior layout and custom cover design',
        'Consistent character and scene illustrations for children’s books',
        'Interactive PDF exports and print-ready publishing masters',
        'Promotional product mockups ready for storefront listings',
      ],
    },
    turnaround: { ar: 'من 4 إلى 6 أيام عمل', en: '4 to 6 business days' },
    idealFor: {
      ar: 'صناع المحتوى، المؤلفين، والأكاديميات التعليمية',
      en: 'Creators, independent authors, coaches, and educational brands',
    },
  },
  {
    id: 'presentations',
    number: '05.',
    title: {
      ar: 'العروض التقديمية وبروفايل الشركات',
      en: 'Presentations & Company Profiles',
    },
    summary: {
      ar: 'إعداد Presentation و Portfolio و Company Profile بتصميم متناسق وواضح يبرز قيمة المشروع أمام المستثمرين والعملاء.',
      en: 'Cohesive pitch decks, portfolios, and company profiles structured to communicate brand authority to investors and enterprise clients.',
    },
    deliverables: {
      ar: [
        'تصميم شرائح عرض متناسقة بهوية العلامة التجارية',
        'إعادة صياغة وترتيب المعلومات والبيانات بأسلوب بصري مقنع',
        'تسليم ملفات قابلة للتعديل (PowerPoint / Google Slides) و PDF',
        'رسوم بيانية وجداول واضحة تسهل قراءة الأرقام والنتائج',
      ],
      en: [
        'Custom slide system aligned with your brand identity',
        'Information structuring for clear executive storytelling',
        'Editable PowerPoint / Google Slides decks plus PDF masters',
        'Clean charts and tabular metrics built for rapid scanning',
      ],
    },
    turnaround: { ar: 'من 3 إلى 4 أيام عمل', en: '3 to 4 business days' },
    idealFor: {
      ar: 'الشركات الباحثة عن تمويل، الوكالات، والمشاريع المتقدمة للمناقصات',
      en: 'Fundraising startups, agencies, and B2B commercial proposals',
    },
  },
  {
    id: 'branding',
    number: '06.',
    title: {
      ar: 'الهوية البصرية والتصميم',
      en: 'Visual Identity & Social Templates',
    },
    summary: {
      ar: 'بناء نظام ألوان وخطوط وتطبيقات بصرية وقوالب للسوشيال ميديا تمنح علامتك التجارية حضوراً متفرداً وموحداً عبر كل المنصات.',
      en: 'Curated color palettes, typographic systems, brand guidelines, and reusable social media templates for unified brand presence.',
    },
    deliverables: {
      ar: [
        'دليل الهوية البصرية: الشعار، نظام الألوان، والخطوط المعتمدة',
        'قوالب جاهزة لمنشورات وقصص إنستغرام وتيك توك',
        'تطبيقات بصرية للمطبوعات والتغليف وتوقيع البريد الإلكتروني',
        'ملفات مصدرية مفتوحة وعالية الدقة لجميع الاستخدامات',
      ],
      en: [
        'Brand style guide covering logo usage, palette, and typography',
        'Reusable templates for Instagram feeds, Stories, and Reels covers',
        'Stationery, packaging, and digital touchpoint applications',
        'High-resolution source files organized for your team',
      ],
    },
    turnaround: { ar: 'من 5 إلى 7 أيام عمل', en: '5 to 7 business days' },
    idealFor: {
      ar: 'العلامات التجارية الجديدة أو المشاريع الراغبة في تحديث هويتها',
      en: 'New brand launches and established businesses undergoing a refresh',
    },
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: { ar: 'الاتفاق على التفاصيل والسعر', en: 'Scope & Price Agreement' },
    description: {
      ar: 'الاتفاق على تفاصيل المشروع والباقة والسعر قبل بدء التنفيذ.',
      en: 'Confirming project details, selected package, and final price prior to starting production.',
    },
  },
  {
    number: '02',
    title: { ar: 'دفع 50% مقدماً للحجز', en: '50% Booking Deposit' },
    description: {
      ar: 'دفع 50% مقدماً لتأكيد الحجز وبدء العمل، ويُكمل باقي المبلغ قبل تسليم النسخة النهائية دون مقدمات إضافية.',
      en: 'A 50% deposit confirms booking and starts production; the balance is completed before final delivery.',
    },
  },
  {
    number: '03',
    title: { ar: 'معاينة الفيديو للمراجعة', en: 'Preview Cut Review' },
    description: {
      ar: 'إرسال معاينة للفيديو لمراجعتها وتطبيق التعديلات المشمولة قبل التسليم النهائي.',
      en: 'Sending a watermarked/preview cut for your review and included revisions before final export.',
    },
  },
  {
    number: '04',
    title: { ar: 'التسليم بأعلى جودة', en: 'Final High-Res Delivery' },
    description: {
      ar: 'بعد اعتمادك للفيديو، تُسلّم النسخة النهائية بأعلى جودة وبالصيغ المطلوبة.',
      en: 'Once approved, final video masters are delivered in high resolution and requested aspect ratios.',
    },
  },
];

export const STUDIO_POLICY_CARDS: StudioPolicyCard[] = [
  {
    id: 'profile',
    number: '01',
    title: {
      ar: 'Fatma | AIGC Creator',
      en: 'Fatma | AIGC Creator',
    },
    subtitle: {
      ar: 'رؤيتك وإبداعي وقوة الذكاء الاصطناعي — التواصل المباشر والروابط الرسمية',
      en: 'Your vision, my creativity, and AI power — direct channels & official links',
    },
    items: {
      ar: [
        'إعلانات فيديو بالذكاء الاصطناعي مصممة خصيصاً لإبراز منتجك وزيادة التفاعل.',
        'أحدث أعمالنا للعملاء: إعلان قهوة للعميل «وادي البن البرازيلي» مع 5 نماذج إعلانية متنوعة.',
      ],
      en: [
        'AI-crafted video commercials tailored to highlight your product and boost engagement.',
        'Recent client work: Coffee commercial for Wadi El-Bon Al-Brazili alongside 5 ad concepts.',
      ],
    },
    isProfileCard: true,
  },
  {
    id: 'revisions',
    number: '02',
    title: {
      ar: 'سياسة التعديلات',
      en: 'Revision Policy',
    },
    subtitle: {
      ar: 'وضوح كامل في مراجعة العمل واعتماد النسخة النهائية',
      en: 'Clear, structured revision rounds after concept approval',
    },
    items: {
      ar: [
        'السعر يشمل 3 تعديلات مجانية على الفيديو، بعد الاتفاق النهائي على الفكرة.',
        'تُحتسب كل الملاحظات في كل جولة إذا أُرسلت بشكل واضح ومحدد.',
        'التعديلات بعد الجولات المجانية تُحتسب بتكلفة جديدة حسب حجم التعديل، وتشمل تغيير النص أو التصميم أو المؤثرات.',
      ],
      en: [
        'Pricing includes 3 free revision rounds on the video after final concept sign-off.',
        'All notes sent clearly and together in one round count as a single revision.',
        'Additional revisions beyond the included 3 rounds are quoted based on scope (copy, visuals, or effects).',
      ],
    },
  },
  {
    id: 'workflow-terms',
    number: '03',
    title: {
      ar: 'آلية العمل وملاحظات مهمة',
      en: 'Booking, Payment & Notes',
    },
    subtitle: {
      ar: 'خطوات واضحة من تأكيد الحجز حتى التسليم بأعلى جودة',
      en: 'Transparent steps from booking deposit to final delivery',
    },
    items: {
      ar: [
        'دفع 50% مقدماً لتأكيد الحجز وبدء العمل، ويُكمل باقي المبلغ قبل تسليم النسخة النهائية.',
        'إرسال معاينة للفيديو لمراجعتها قبل تسليم النسخة النهائية بأعلى جودة وبالصيغ المطلوبة.',
        'تغيير الفكرة الأساسية أو السيناريو بعد الموافقة أو إعادة تنفيذ الفيديو بالكامل يُحتسب كاتفاق/عمل جديد.',
        'يرجى إرسال كافة تفاصيل المشروع والملفات المطلوبة عند الحجز لضمان سرعة التنفيذ.',
      ],
      en: [
        'A 50% booking deposit initiates production; the remaining 50% is settled prior to final delivery.',
        'A preview cut is shared for review before delivering final high-resolution masters.',
        'Changing the core concept after approval or requesting a full rebuild counts as a new production scope.',
        'Please provide complete project details upfront to keep delivery fast and on schedule.',
      ],
    },
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'basic',
    name: { ar: 'أساسية', en: 'Basic' },
    subtitle: {
      ar: 'مناسبة للعرض السريع للمنتجات والصفحات الناشئة',
      en: 'Ideal for quick product spotlights and emerging stores',
    },
    priceNumber: 300,
    price: { ar: '300 ج.م', en: '300 EGP' },
    period: { ar: 'للفيديو', en: 'per video' },
    features: {
      ar: [
        'مشاهد للمنتج',
        'حركة بسيطة',
        'موسيقى ونص إعلاني',
      ],
      en: [
        'Product showcase scenes',
        'Smooth subtle motion',
        'Music and promotional captions',
      ],
    },
    turnaround: { ar: '10 - 15 ثانية', en: '10 – 15 seconds' },
  },
  {
    id: 'creative',
    name: { ar: 'إبداعية', en: 'Creative' },
    subtitle: {
      ar: 'الأنسب للإعلانات الجذابة وإبراز هوية المنتج بوضوح',
      en: 'Most requested tier for engaging vertical social commercials',
    },
    priceNumber: 600,
    price: { ar: '600 ج.م', en: '600 EGP' },
    period: { ar: 'للفيديو', en: 'per video' },
    recommended: true,
    features: {
      ar: [
        'مشاهد إبداعية',
        'حركة سينمائية',
        'إبراز المنتج',
        'موسيقى وانتقالات',
      ],
      en: [
        'Creative AI scene direction',
        'Cinematic camera motion',
        'Focused product highlighting',
        'Music & seamless transitions',
      ],
    },
    turnaround: { ar: '20 - 30 ثانية', en: '20 – 30 seconds' },
  },
  {
    id: 'premium',
    name: { ar: 'مميزة', en: 'Premium' },
    subtitle: {
      ar: 'قصة إعلانية متكاملة بمشاهد متعددة ومؤثرات متقدمة',
      en: 'Complete narrative commercial with multi-scene storytelling & VFX',
    },
    priceNumber: 900,
    price: { ar: '900 ج.م', en: '900 EGP' },
    period: { ar: 'للفيديو', en: 'per video' },
    features: {
      ar: [
        'مشاهد متعددة',
        'مؤثرات بصرية متقدمة',
        'قصة إعلانية',
        'مونتاج سينمائي',
      ],
      en: [
        'Multi-scene narrative flow',
        'Advanced visual effects',
        'Full commercial storyline',
        'Cinematic editing & pacing',
      ],
    },
    turnaround: { ar: '30 - 40 ثانية', en: '30 – 40 seconds' },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'turnaround-time',
    question: {
      ar: 'كم تستغرق مدة تنفيذ وتسليم الفيديو أو التصميم؟',
      en: 'How long does production and final delivery take?',
    },
    answer: {
      ar: 'تعتمد المدة على نوع الخدمة وحجم المشروع؛ غالباً ما يتم تسليم إعلانات الفيديو خلال 3 إلى 5 أيام عمل، والمنيو الإلكتروني خلال 48 إلى 72 ساعة، بينما تستغرق المواقع والهوية البصرية من 4 إلى 7 أيام عمل بعد استلام كافة البيانات وتأكيد الحجز.',
      en: 'Turnaround depends on the service and scope: AI video commercials typically take 3 to 5 business days, digital restaurant menus take 48 to 72 hours, and websites or brand identities take 4 to 7 business days once full brief assets and the booking deposit are received.',
    },
  },
  {
    id: 'payment-methods',
    question: {
      ar: 'ما هي طرق الدفع المتاحة وما قيمة مقدم الحجز؟',
      en: 'How does the deposit work?',
    },
    answer: {
      ar: 'يتم دفع 50% مقدم حجز لتأكيد البدء في العمل، ويُستكمل باقي المبلغ (50%) قبل تسليم النسخة النهائية بأعلى جودة. الدفع متاح بسهولة عبر فودافون كاش أو إنستا باي على الرقم 01110082595.',
      en: 'A 50% deposit confirms your slot and starts production, and the remaining 50% is due before final high-resolution delivery. Payment details are shared with the invoice once the scope is agreed.',
    },
  },
  {
    id: 'deliverable-formats',
    question: {
      ar: 'ما نوع وصيغ الملفات التي أستلمها عند انتهاء المشروع؟',
      en: 'What file formats and deliverables will I receive?',
    },
    answer: {
      ar: 'لإعلانات الفيديو تستلم ملفات MP4 عالية الدقة جاهزة للنشر بالمقاسات المطلوبة (9:16 لريلز وتيك توك وسناب شات، أو 16:9 عند الطلب). أما المنيو الرقمي، الكتب الرقمية، العروض التقديمية، والهوية البصرية فتُسلّم بصيغ PDF عالية الدقة وروابط أو ملفات قابلة للتعديل حسب الخدمة.',
      en: 'For video ads, you receive high-resolution MP4 exports tailored for Reels, TikTok, and Shorts (9:16 vertical, plus 16:9 when requested). Digital menus, e-books, pitch decks, and brand identities are delivered as print/web-ready PDFs and editable source files where applicable.',
    },
  },
  {
    id: 'revision-policy',
    question: {
      ar: 'كم عدد التعديلات المجانية المتاحة؟',
      en: 'How many free revisions are included?',
    },
    answer: {
      ar: 'يشمل السعر 3 تعديلات مجانية بعد الاتفاق النهائي على الفكرة. وتُحتسب جميع الملاحظات المرسلة معاً بوضوح في كل جولة كتعديل واحد، أما تغيير الفكرة الأساسية بالكامل بعد الموافقة فيُحتسب كاتفاق جديد.',
      en: 'Every project includes 3 free revision rounds after final concept approval. Consolidated notes sent clearly in one round count as a single revision; changing the entire core concept after approval is scoped separately.',
    },
  },
  {
    id: 'preview-before-balance',
    question: {
      ar: 'هل يمكنني مراجعة معاينة العمل قبل استكمال الدفع النهائي؟',
      en: 'Can I review a preview cut before completing the final balance?',
    },
    answer: {
      ar: 'بالتأكيد؛ يتم إرسال نسخة معاينة للفيديو أو التصميم لمراجعتها وتطبيق التعديلات المشمولة، وبعد اعتمادك النهائي وإتمام الـ 50% المتبقية تُسلّم الملفات الأصلية بأعلى جودة.',
      en: 'Yes. A watermarked/preview version is shared for your review and included revisions. Once approved and the remaining 50% balance is completed, your final unwatermarked high-res masters are delivered.',
    },
  },
  {
    id: 'how-to-start',
    question: {
      ar: 'ما البيانات المطلوبة لبدء تنفيذ مشروعي فوراً؟',
      en: 'What details should I send to start my project right away?',
    },
    answer: {
      ar: 'أرسل اسم العلامة التجارية، صور أو تفاصيل المنتج، الفكرة أو الرسالة التسويقية المطلوبة، والمنصات المستهدفة عبر واتساب (01013308014) أو نموذج الطلب بالأسفل لنبدأ التجهيز فوراً.',
      en: 'Share your brand name, product photos or details, campaign goal, and target platforms via WhatsApp (+20 101 330 8014) or the brief form below so we can begin right away.',
    },
  },
];

export const UI_COPY = {
  brand: {
    ar: 'Fatma | AIGC Creator',
    en: 'Fatma Omar',
  },
  nav: {
    portfolio: { ar: 'الأعمال', en: 'Work' },
    services: { ar: 'الخدمات', en: 'Services' },
    testimonials: { ar: 'بياناتي والسياسة', en: 'Profile' },
    packages: { ar: 'الباقات', en: 'Packages' },
    contact: { ar: 'تواصل معنا', en: 'Contact' },
    cta: { ar: 'ابدأ مشروعك', en: 'Start a project' },
  },
  hero: {
    kicker: {
      ar: 'خدمات الاستوديو الإبداعي · إعلانات الذكاء الاصطناعي وتصميم المواقع والهوية',
      en: 'AI Video Ads · Web & Digital Menus · Brand Identity',
    },
    headline: {
      ar: 'حلول إبداعية ورقمية متكاملة ترتقي بحضور علامتك التجارية',
      en: 'Editorial AI video ads and digital design engineered to perform.',
    },
    subheadline: {
      ar: 'من إعلانات الفيديو بالذكاء الاصطناعي والمنيو الإلكتروني للمطاعم، إلى تصميم المواقع، الكتب الرقمية، بروفايل الشركات، وبناء الهوية البصرية المتكاملة.',
      en: 'From AI commercial videos and QR restaurant menus to conversion-focused landing pages, illustrated digital books, company profiles, and cohesive brand identities.',
    },
    primaryCta: { ar: 'اطلب عرض سعر لمشروعك', en: 'Request a Project Brief' },
    secondaryCta: { ar: 'استعرض الأعمال المختارة', en: 'Explore Selected Works' },
    portraitCaption: {
      ar: 'Fatma | AIGC Creator',
      en: 'Fatma | AIGC Creator',
    },
  },
  portfolio: {
    kicker: { ar: 'أعمالي', en: 'Portfolio' },
    title: { ar: 'نماذج أعمالنا', en: 'Selected work' },
    subtitle: {
      ar: 'إعلانات منتجات وأكل، إعلانات طبية، أنيميشن 3D، سينمائي، ريلز، ومنيو QR وصفحات هبوط. اضغطي أي نموذج تشوفيه، أو اطلبي شغلاً مشابهاً.',
      en: 'Product and food ads, clinic campaigns, 3D animation, brand films, social reels, and QR menus with landing pages. Open any piece to watch it, or ask for something along the same lines.',
    },
    sectionsLabel: { ar: 'أقسام الأعمال', en: 'Work sections' },
    watchLabel: { ar: 'شاهد الفيديو', en: 'Watch' },
    worksCount: { ar: 'أعمال', en: 'works' },
    viewDetails: { ar: 'عرض التفاصيل', en: 'View details' },
    requestSimilar: { ar: 'اطلب مثله', en: 'Request something similar' },
    challengeLabel: { ar: 'الفكرة والهدف', en: 'Concept and goal' },
    executionLabel: { ar: 'أسلوب التنفيذ', en: 'Production approach' },
    resultsLabel: { ar: 'مواصفات العرض', en: 'Display specs' },
    specsLabel: { ar: 'المواصفات الفنية', en: 'Deliverable specs' },
  },
  services: {
    kicker: { ar: 'خدمات الاستوديو الإبداعي', en: 'Studio capabilities' },
    title: { ar: 'كل خدمات Fatma | AIGC Creator', en: 'Six services, one creative desk' },
    deliverablesLabel: { ar: 'ما الذي تستلمه فعلياً', en: 'What you receive' },
    turnaroundLabel: { ar: 'مدة التنفيذ المتوقعة', en: 'Estimated turnaround' },
    idealForLabel: { ar: 'مثالية لـ', en: 'Best suited for' },
    bookService: { ar: 'احجز هذه الخدمة', en: 'Book this service' },
    workflowKicker: { ar: 'منهجية التنفيذ', en: 'How we work' },
    workflowTitle: { ar: 'من الفكرة إلى الإطلاق في أربع خطوات واضحة', en: 'From brief to finished films in four steps' },
  },
  testimonials: {
    kicker: { ar: 'القنوات الرسمية وسياسة العمل', en: 'Profile and working terms' },
    title: {
      ar: 'القنوات الرسمية وسياسة التعديلات — Fatma | AIGC Creator',
      en: 'Official channels, links and working terms',
    },
  },
  packages: {
    kicker: { ar: 'الباقات والأسعار', en: 'Packages' },
    title: { ar: 'باقات إعلانات الفيديو', en: 'Video packages' },
    subtitle: {
      ar: 'الأسعار ابتدائية بالجنيه المصري، وتختلف حسب الفكرة وعدد المشاهد والتعليق الصوتي والمؤثرات المطلوبة.',
      en: 'Each project is quoted individually. Concept, scene count, voiceover and visual effects set the scope, and you receive a fixed quote before production starts.',
    },
    recommendedLabel: { ar: 'الأكثر اختياراً', en: 'Most requested' },
    selectPackage: { ar: 'اختر هذه الباقة', en: 'Select this package' },
    quoteLabel: { ar: 'اطلب عرض سعر', en: 'Request a quote' },
  },
  faq: {
    kicker: { ar: 'الأسئلة الشائعة', en: 'FAQ' },
    title: {
      ar: 'كل ما تحتاج معرفته قبل بدء مشروعك',
      en: 'Everything you need to know before we start',
    },
    subtitle: {
      ar: 'تفاصيل واضحة حول مدة التنفيذ والتسليم، طرق الدفع، التعديلات، وصيغ الملفات المستلمة.',
      en: 'Turnaround, payments, revisions and final file formats, in plain terms.',
    },
    cta: { ar: 'لديك استفسار آخر؟ تواصل معنا', en: 'Have another question? Get in touch' },
  },
  contact: {
    kicker: { ar: 'تواصل معنا', en: 'Start a collaboration' },
    title: {
      ar: 'شاركنا فكرتك لنبدأ التنفيذ — أخبرنا عن مشروعك القادم',
      en: 'Share your brief and campaign timeline',
    },
    subtitle: {
      ar: 'يمكنك مراسلتي مباشرة عبر واتساب أو البريد الإلكتروني أو إرسال تفاصيل مشروعك من النموذج التالي.',
      en: 'Reach me on WhatsApp or email, or send the brief through the form.',
    },
    directTitle: { ar: 'بيانات التواصل والدفع والروابط الرسمية', en: 'Direct contact and official links' },
    emailLabel: { ar: 'البريد الإلكتروني', en: 'Email' },
    whatsappLabel: { ar: 'واتساب', en: 'WhatsApp' },
    cashLabel: { ar: 'حساب الكاش وإنستا باي (للدفع)', en: 'Vodafone Cash & InstaPay (Payment)' },
    locationLabel: { ar: 'نطاق العمل', en: 'Coverage' },
    locationValue: { ar: 'مصر · العمل عن بُعد لجميع العملاء والأنشطة التجارية', en: 'Egypt · remote production for clients worldwide' },
    availabilityNote: {
      ar: 'ملاحظة: يُدفع 50% مقدماً لتأكيد الحجز وبدء التنفيذ، ويُستكمل الباقي قبل تسليم النسخة النهائية.',
      en: 'A 50% deposit confirms the booking and starts production; the balance is due before final delivery.',
    },
    form: {
      name: { ar: 'الاسم الكامل', en: 'Full name' },
      namePlaceholder: { ar: 'مثال: أحمد محمود', en: 'e.g., Ahmed Mahmoud' },
      email: { ar: 'البريد الإلكتروني أو رقم واتساب', en: 'Email or WhatsApp Number' },
      emailPlaceholder: { ar: 'name@brand.com أو 01013308014', en: 'name@brand.com or +20 101 330 8014' },
      brand: { ar: 'اسم العلامة التجارية أو النشاط', en: 'Brand or business name' },
      brandPlaceholder: { ar: 'مثال: وادي البن البرازيلي', en: 'e.g., Wadi El-Bon Al-Brazili' },
      service: { ar: 'الخدمة أو الباقة المطلوبة', en: 'Service or package' },
      budget: { ar: 'الميزانية التقديرية', en: 'Budget' },
      details: { ar: 'نبذة عن المشروع والهدف الإعلاني', en: 'Project brief and goals' },
      detailsPlaceholder: {
        ar: 'اذكر نوع المنتج، المنصات المستهدفة، وموعد الإطلاق المطلوب...',
        en: 'Describe your product category, target ad platforms, and launch timeline...',
      },
      submit: { ar: 'إرسال طلب المشروع', en: 'Send brief' },
      successTitle: { ar: 'تم تجهيز تفاصيل مشروعك بنجاح', en: 'Your project brief is ready' },
      successBody: {
        ar: 'شكراً لتواصلك مع Fatma | AIGC Creator. تم حفظ تفاصيل طلبك ويمكنك أيضاً إرسالها مباشرة عبر واتساب على الرقم 01013308014 لسرعة الرد.',
        en: 'Thank you for reaching out to Fatma | AIGC Creator. Your brief has been recorded and you can also send it directly via WhatsApp (+20 101 330 8014).',
      },
      sendAnother: { ar: 'إرسال طلب جديد', en: 'Send another brief' },
      errName: { ar: 'يرجى إدخال الاسم الكامل.', en: 'Please enter your full name.' },
      errContact: {
        ar: 'يرجى إدخال بريد إلكتروني صحيح أو رقم هاتف/واتساب صالح.',
        en: 'Please provide a valid email address or phone/WhatsApp number.',
      },
      errDetails: {
        ar: 'يرجى كتابة نبذة مختصرة عن المشروع (15 حرفاً على الأقل).',
        en: 'Please share a brief description of your project (at least 15 characters).',
      },
    },
  },
  footer: {
    rights: {
      ar: '© 2026 Fatma | AIGC Creator. جميع الحقوق محفوظة.',
      en: '© 2026 Fatma | AIGC Creator. All rights reserved.',
    },
    tagline: {
      ar: 'Fatma | AIGC Creator · رؤيتك وإبداعي وقوة الذكاء الاصطناعي',
      en: 'Fatma Omar · AI video, digital design and brand identity',
    },
  },
};
