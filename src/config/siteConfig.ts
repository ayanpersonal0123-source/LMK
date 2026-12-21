export interface DesignCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  layoutNote: string;
  image: string;
  alt: string;
  whatsappPrompt: string;
  featuredSpan?: 'wide' | 'tall' | 'standard';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Island & Open' | 'L & U-Shaped' | 'Parallel & Straight' | 'Details';
  finish: string;
  image: string;
  alt: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export interface YouTubeVideoItem {
  id: string;
  title: string;
  subtitle: string;
  /**
   * Paste an 11-character YouTube video ID (e.g. "dQw4w9WgXcQ") to render an
   * interactive embedded YouTube player directly on the page. Leave empty ("")
   * to link cleanly to the official @lucknowmodularkitchen YouTube channel.
   */
  videoId: string;
  thumbnail: string;
  durationLabel: string;
}

export interface InstagramPostItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
  iconKey: 'design' | 'space' | 'custom' | 'finish' | 'storage' | 'craft';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Lucknow Modular Kitchen, I am interested in your modular kitchen designs. Please share your designs, details and pricing.';

export const siteConfig = {
  businessName: 'Lucknow Modular Kitchen',
  category: 'Modular Kitchen Design & Interior Services',
  /**
   * Place your official logo image inside /public/logo.png (or /public/logo.svg)
   * and update logoPath to '/logo.png'. While empty, the site renders a clean
   * architectural wordmark without broken image requests.
   */
  logoPath: '',
  logoAlt: 'Lucknow Modular Kitchen official logo',

  phoneDisplay: '+91 831 834 3028',
  phoneHref: 'tel:+918318343028',
  whatsappNumber: '918318343028',
  whatsappBaseUrl: 'https://wa.me/918318343028',
  whatsappDefaultMessage: DEFAULT_WHATSAPP_MESSAGE,

  address:
    'Doon Public School, Bajrang Nagar, Kalyanpur, Lucknow, Uttar Pradesh 226022, India.',
  shortAddress: 'Bajrang Nagar, Kalyanpur, Lucknow 226022',

  googleRating: {
    score: '4.4',
    outOf: '5',
    reviewCount: '75',
    /**
     * Replace with your exact Google Maps share URL when ready.
     */
    reviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Lucknow+Modular+Kitchen+Bajrang+Nagar+Kalyanpur+Lucknow+226022',
  },

  googleMaps: {
    /**
     * Replace with your exact Google Maps share link or Embed iframe URL.
     */
    shareUrl:
      'https://www.google.com/maps/search/?api=1&query=Doon+Public+School+Bajrang+Nagar+Kalyanpur+Lucknow+Uttar+Pradesh+226022',
    embedUrl:
      'https://maps.google.com/maps?q=Bajrang%20Nagar%2C%20Kalyanpur%2C%20Lucknow%2C%20Uttar%20Pradesh%20226022&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },

  social: {
    instagramUrl: 'https://www.instagram.com/lucknowmodularkitchen.in/',
    instagramHandle: '@lucknowmodularkitchen.in',
    youtubeUrl: 'https://www.youtube.com/@lucknowmodularkitchen',
    youtubeHandle: '@lucknowmodularkitchen',
    facebookUrl:
      'https://www.facebook.com/Lucknow-modular-kitchen8318343028-111092440324841',
  },

  hero: {
    headline: 'Where Beautiful Kitchens Meet Thoughtful Design.',
    subtitle:
      'Transforming everyday spaces into elegant, functional and thoughtfully designed modular kitchens in Lucknow.',
    image: '/src/assets/images/sage_hero_kitchen_1797866040371.jpg',
    imageAlt:
      'Modern sage-green modular kitchen in Lucknow with cream veined marble waterfall island and natural walnut accents',
  },

  about: {
    heading: 'Designed Around Your Lifestyle.',
    paragraphs: [
      'A well-designed kitchen anchors daily life. As a dedicated modular kitchen designer in Lucknow, Lucknow Modular Kitchen starts every project with how your household cooks, gathers, and stores essentials—balancing refined visual calm with practical ergonomics.',
      'Our kitchen interior design service focuses on custom modular kitchen layouts tailored to exact room dimensions, combining durable finishes and smart storage hardware with thoughtful options suited for both luxury and affordable modular kitchen budgets in Lucknow.',
    ],
    highlights: [
      { label: 'Approach', value: 'Custom Modular Kitchen Planning' },
      { label: 'Storage', value: 'Smart Ergonomic Organisers' },
      { label: 'Aesthetic', value: 'Modern Minimalist Finishes' },
    ],
    image: '/src/assets/images/sage_detail_pantry_1797866044021.jpg',
    imageAlt:
      'Custom muted sage-green and natural walnut modular kitchen pantry unit with illuminated display niche',
  },

  designCategories: [
    {
      id: 'l-shaped',
      number: '01',
      title: 'L-Shaped Modular Kitchens',
      subtitle: 'Corner Efficiency · Open Movement',
      description:
        'Clean two-wall geometry that maximises corner utility while keeping the centre of the room open for effortless movement and natural light.',
      layoutNote: 'Ideal for compact to mid-sized apartments and open dining transitions.',
      image: '/src/assets/images/sage_l_shaped_kitchen_1797866041262.jpg',
      alt: 'L-shaped modular kitchen with muted sage-green lower cabinets, cream marble counter, and walnut open shelving',
      whatsappPrompt:
        'Hello Lucknow Modular Kitchen, I am interested in L-Shaped Modular Kitchen designs. Please share layouts, details and pricing.',
      featuredSpan: 'wide',
    },
    {
      id: 'u-shaped',
      number: '02',
      title: 'U-Shaped Modular Kitchens',
      subtitle: 'Three-Wall Workflow · Generous Prep Zone',
      description:
        'Wrap-around counter surfaces and continuous storage zones crafted for households that value distinct prep, cooking, and clean-up stations.',
      layoutNote: 'Suited to spacious family kitchens requiring abundant counter depth.',
      image: '/src/assets/images/sage_u_shaped_kitchen_1797866040750.jpg',
      alt: 'U-shaped modular kitchen with muted sage-green cabinetry, warm cream quartz counter, and walnut peninsula',
      whatsappPrompt:
        'Hello Lucknow Modular Kitchen, I am interested in U-Shaped Modular Kitchen designs. Please share layouts, details and pricing.',
      featuredSpan: 'standard',
    },
    {
      id: 'parallel',
      number: '03',
      title: 'Parallel Modular Kitchens',
      subtitle: 'Dual-Counter Precision · Zero Wasted Steps',
      description:
        'Symmetrical facing runs with dedicated dry and wet work zones, keeping appliances, pantry storage, and prep counters within immediate reach.',
      layoutNote: 'Architectural efficiency for elongated kitchen footprints.',
      image: '/src/assets/images/sage_parallel_kitchen_1797866044058.jpg',
      alt: 'Parallel galley modular kitchen pairing matte sage-green handleless cabinets with a tall walnut pantry wall',
      whatsappPrompt:
        'Hello Lucknow Modular Kitchen, I am interested in Parallel Modular Kitchen designs. Please share layouts, details and pricing.',
      featuredSpan: 'standard',
    },
    {
      id: 'island',
      number: '04',
      title: 'Island Modular Kitchens',
      subtitle: 'Social Centrepiece · Sculptural Presence',
      description:
        'A freestanding culinary island paired with full-height pantry walls, uniting food preparation, casual dining, and warm conversation in one frame.',
      layoutNote: 'Built for open-plan residences and generous floor plates.',
      image: '/src/assets/images/sage_island_kitchen_1797866041995.jpg',
      alt: 'Island modular kitchen with fluted walnut island base, cream veined marble top, and sage-green tall cabinetry',
      whatsappPrompt:
        'Hello Lucknow Modular Kitchen, I am interested in Island Modular Kitchen designs. Please share layouts, details and pricing.',
      featuredSpan: 'wide',
    },
    {
      id: 'straight',
      number: '05',
      title: 'Straight Modular Kitchens',
      subtitle: 'Linear Simplicity · Uncluttered Profile',
      description:
        'A single uninterrupted run integrating tall appliance housing, overhead cabinets, and deep base drawers into a crisp architectural elevation.',
      layoutNote: 'Tailored for studios, urban residences, and streamlined living spaces.',
      image: '/src/assets/images/sage_hero_kitchen_1797866040371.jpg',
      alt: 'Streamlined straight modular kitchen elevation in muted sage green with cream marble and walnut shelving',
      whatsappPrompt:
        'Hello Lucknow Modular Kitchen, I am interested in Straight Modular Kitchen designs. Please share layouts, details and pricing.',
      featuredSpan: 'standard',
    },
    {
      id: 'contemporary',
      number: '06',
      title: 'Contemporary Modular Kitchens',
      subtitle: 'Handleless Profiles · Tactile Finishes',
      description:
        'Handleless Gola channels, warm timber veneers, matte acrylic surfaces, and concealed task lighting curated for a quiet contemporary aesthetic.',
      layoutNote: 'Custom-configured finishes, lighting, and concealed hardware.',
      image: '/src/assets/images/sage_detail_pantry_1797866044021.jpg',
      alt: 'Contemporary modular kitchen cabinetry combining muted sage-green laminate with natural walnut veneer',
      whatsappPrompt:
        'Hello Lucknow Modular Kitchen, I am interested in Contemporary Modular Kitchen designs. Please share layouts, details and pricing.',
      featuredSpan: 'tall',
    },
  ] as DesignCategory[],

  galleryItems: [
    {
      id: 'gal-1',
      title: 'Sage Green & Walnut Waterfall Island',
      category: 'Island & Open',
      finish: 'Matte Sage Green · Natural Walnut · Cream Marble',
      image: '/src/assets/images/sage_hero_kitchen_1797866040371.jpg',
      alt: 'Open-plan sage-green modular kitchen with cream marble waterfall island and walnut shelving',
      aspect: 'landscape',
    },
    {
      id: 'gal-2',
      title: 'Illuminated Sage Pantry & Marble Corner',
      category: 'Details',
      finish: 'Sage Matte Laminate · Walnut Veneer · Warm LED',
      image: '/src/assets/images/sage_detail_pantry_1797866044021.jpg',
      alt: 'Floor-to-ceiling sage-green and natural walnut modular kitchen pantry niche',
      aspect: 'portrait',
    },
    {
      id: 'gal-3',
      title: 'Sage & Ivory L-Shaped Residence',
      category: 'L & U-Shaped',
      finish: 'Sage Lower Cabinets · Ivory Uppers · Cream Quartz',
      image: '/src/assets/images/sage_l_shaped_kitchen_1797866041262.jpg',
      alt: 'L-shaped modular kitchen with sage-green base units and warm walnut open shelving',
      aspect: 'landscape',
    },
    {
      id: 'gal-4',
      title: 'Fluted Walnut & Sage Island Showcase',
      category: 'Island & Open',
      finish: 'Fluted Walnut · Calacatta Cream Top · Sage Tall Units',
      image: '/src/assets/images/sage_island_kitchen_1797866041995.jpg',
      alt: 'Modern architectural island kitchen pairing fluted walnut with matte sage cabinetry',
      aspect: 'landscape',
    },
    {
      id: 'gal-5',
      title: 'Parallel Sage & Walnut Galley',
      category: 'Parallel & Straight',
      finish: 'Handleless Sage Matte · Walnut Tall Wall · Honed Marble',
      image: '/src/assets/images/sage_parallel_kitchen_1797866044058.jpg',
      alt: 'Parallel modular kitchen with linear warm ceiling lighting and walnut oven wall',
      aspect: 'landscape',
    },
    {
      id: 'gal-6',
      title: 'U-Shaped Sage Peninsula Kitchen',
      category: 'L & U-Shaped',
      finish: 'Muted Sage Cabinetry · Walnut Peninsula · Cream Quartz',
      image: '/src/assets/images/sage_u_shaped_kitchen_1797866040750.jpg',
      alt: 'Sunlit U-shaped sage-green modular kitchen with walnut breakfast peninsula',
      aspect: 'landscape',
    },
  ] as GalleryItem[],

  whyChooseUs: [
    {
      number: '01',
      title: 'Modern Kitchen Designs',
      description:
        'Clean architectural lines, balanced proportions, and warm contemporary palettes tailored to modern homes.',
      iconKey: 'design',
    },
    {
      number: '02',
      title: 'Smart Space Utilisation',
      description:
        'Every corner, vertical wall, and under-counter zone is planned to eliminate dead space and improve flow.',
      iconKey: 'space',
    },
    {
      number: '03',
      title: 'Customised Solutions',
      description:
        'Layouts, counter heights, and appliance housings configured specifically around your room and cooking habits.',
      iconKey: 'custom',
    },
    {
      number: '04',
      title: 'Quality Finishes',
      description:
        'Curated matte laminates, acrylics, natural wood textures, and stone worktops selected for everyday durability.',
      iconKey: 'finish',
    },
    {
      number: '05',
      title: 'Functional Storage',
      description:
        'Deep tandem drawers, tall pantry pull-outs, and organised cutlery inserts that keep counters clutter-free.',
      iconKey: 'storage',
    },
    {
      number: '06',
      title: 'Professional Workmanship',
      description:
        'Careful site measurement, clean joinery alignment, and attentive execution from design consultation to fitting.',
      iconKey: 'craft',
    },
  ] as WhyChooseUsItem[],

  instagramFeed: [
    {
      id: 'ig-1',
      title: 'Sage Cabinetry & Cream Marble Island',
      caption: 'Under-cabinet lighting over veined marble and fluted walnut.',
      image: '/src/assets/images/sage_hero_kitchen_1797866040371.jpg',
      alt: 'Sage-green modular kitchen island showcase',
    },
    {
      id: 'ig-2',
      title: 'Custom Sage Pantry Detail',
      caption: 'Floor-to-ceiling walnut veneer paired with muted sage matte cabinetry.',
      image: '/src/assets/images/sage_detail_pantry_1797866044021.jpg',
      alt: 'Custom sage-green modular kitchen pantry joinery',
    },
    {
      id: 'ig-3',
      title: 'Sage & Walnut L-Shaped Flow',
      caption: 'Warm ivory upper cabinets paired with natural wood shelves.',
      image: '/src/assets/images/sage_l_shaped_kitchen_1797866041262.jpg',
      alt: 'L-shaped sage-green kitchen with walnut open shelves',
    },
    {
      id: 'ig-4',
      title: 'Parallel Galley Elevation',
      caption: 'Handleless sage cabinetry opposing a full-height walnut pantry.',
      image: '/src/assets/images/sage_parallel_kitchen_1797866044058.jpg',
      alt: 'Parallel sage and walnut modular kitchen interior',
    },
    {
      id: 'ig-5',
      title: 'Sculptural Island Living',
      caption: 'Fluted walnut island balanced against sage handleless tall units.',
      image: '/src/assets/images/sage_island_kitchen_1797866041995.jpg',
      alt: 'Island modular kitchen with fluted walnut base',
    },
    {
      id: 'ig-6',
      title: 'Sunlit U-Shaped Peninsula',
      caption: 'Muted sage cabinetry complemented by warm walnut breakfast seating.',
      image: '/src/assets/images/sage_u_shaped_kitchen_1797866040750.jpg',
      alt: 'U-shaped sage-green modular kitchen with walnut peninsula',
    },
  ] as InstagramPostItem[],

  youtubeVideos: [
    {
      id: 'yt-1',
      title: 'L-Shaped & Tall Unit Walkthrough',
      subtitle: 'Space planning, tandem drawer organisation & finish detailing',
      videoId: '',
      thumbnail: '/src/assets/images/sage_l_shaped_kitchen_1797866041262.jpg',
      durationLabel: 'Kitchen Tour',
    },
    {
      id: 'yt-2',
      title: 'Island & Contemporary Kitchen Finishes',
      subtitle: 'Fluted walnut cabinetry, cream marble & warm lighting',
      videoId: '',
      thumbnail: '/src/assets/images/sage_island_kitchen_1797866041995.jpg',
      durationLabel: 'Design Showcase',
    },
    {
      id: 'yt-3',
      title: 'Parallel & U-Shaped Storage Solutions',
      subtitle: 'Smart corner units, pantry pull-outs & ergonomic workflows',
      videoId: '',
      thumbnail: '/src/assets/images/sage_parallel_kitchen_1797866044058.jpg',
      durationLabel: 'Storage Guide',
    },
  ] as YouTubeVideoItem[],

  faqs: [
    {
      id: 'faq-1',
      question: 'What modular kitchen layouts do you design in Lucknow?',
      answer:
        'Lucknow Modular Kitchen designs custom L-shaped, U-shaped, parallel galley, island, straight-line, and contemporary handleless modular kitchens tailored to your floor plan and daily cooking workflow.',
    },
    {
      id: 'faq-2',
      question:
        'Do you offer custom modular kitchen solutions for compact and spacious homes?',
      answer:
        'Yes. Every custom modular kitchen is planned around exact site measurements, optimizing corner storage, tall pantry units, and worktop depth for both compact apartments and large residences in Lucknow.',
    },
    {
      id: 'faq-3',
      question:
        'Can I plan an affordable modular kitchen in Lucknow without compromising on finish?',
      answer:
        'Yes. We help homeowners select cabinetry materials, matte or acrylic finishes, hardware, and storage modules that align with both functional requirements and project budgets.',
    },
    {
      id: 'faq-4',
      question: 'How can I enquire about modular kitchen designs and pricing?',
      answer:
        'You can message us directly on WhatsApp or call +91 831 834 3028, or visit our Bajrang Nagar, Kalyanpur address in Lucknow to discuss layouts, materials, and estimates.',
    },
  ] as FaqItem[],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || siteConfig.whatsappDefaultMessage;
  return `${siteConfig.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
