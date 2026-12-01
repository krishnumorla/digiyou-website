// All editable site content lives here.
module.exports = {
  brand: {
    name: 'DigiYou',
    legal: 'MU DIGI YOU SOLUTIONS (OPC) Private Limited',
    tagline: 'Beyond Boundaries, Beyond Brands. Sparking Ideas, Igniting Success.',
    founded: 2020,
    email: 'hello@digiyou.in',
    phone: '+91 88972 23636',
    phoneRaw: '+918897223636',
    whatsapp: 'https://wa.me/918897223636',
    offices: [
      {
        city: 'Visakhapatnam',
        address: 'D.no. 50-80-1 & 2, Flat No. 401, Seethampeta, Akkayyapalem, Visakhapatnam, Andhra Pradesh 530016'
      },
      {
        city: 'Hyderabad',
        address: 'First Floor, Plot No. 58, Road No. 02, Kakatiya Hills, Madhapur, Telangana 500081'
      }
    ],
    social: [
      { name: 'Instagram', url: 'https://www.instagram.com/the_digi_you/' },
      { name: 'Facebook', url: 'https://www.facebook.com/TheDigiYou/' },
      { name: 'LinkedIn', url: 'https://in.linkedin.com/company/digiyouvizag' }
    ]
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Approach', href: '/approach' },
    { label: 'Work', href: '/work' },
    { label: 'Contact', href: '/contact' }
  ],

  services: [
    {
      id: 'digital-marketing', img: '/img/svc-marketing.jpg', icon: '◎', title: 'Digital Marketing',
      blurb: 'Campaigns that find the right people and turn attention into enquiries.',
      items: ['SEO', 'Google & Meta Ads (PPC)', 'Email marketing', 'Content marketing', 'WhatsApp automation']
    },
    {
      id: 'web-design', img: '/img/svc-web.jpg', icon: '▢', title: 'Websites & E-commerce',
      blurb: 'Fast, good-looking websites and online stores built to convert.',
      items: ['Business websites', 'E-commerce stores', 'Landing pages', 'A/B testing', 'Maintenance']
    },
    {
      id: 'social-media', img: '/img/svc-social.jpg', icon: '✦', title: 'Social Media',
      blurb: 'Consistent, on-brand content that builds a community around you.',
      items: ['Content calendars', 'Reels & short video', 'Community management', 'Influencer collabs']
    },
    {
      id: 'branding', img: '/img/svc-brand.jpg', icon: '◆', title: 'Brand Strategy & Identity',
      blurb: 'A clear position and a visual identity people remember.',
      items: ['Brand strategy', 'Logo & identity', 'Brand guidelines', 'Naming & messaging']
    },
    {
      id: 'video', img: '/img/svc-video.jpg', icon: '▶', title: 'Video Production',
      blurb: 'From concept to final cut — ads, brand films and social video.',
      items: ['Ad films', 'Product shoots', 'Corporate videos', 'Motion graphics']
    },
    {
      id: 'graphic-design', img: '/img/art-motion.jpg', icon: '◐', title: 'Graphic Design',
      blurb: 'Creative that works everywhere — on screen, in print and in store.',
      items: ['Social creatives', 'Print & packaging', 'Brochures & decks', 'Outdoor']
    },
    {
      id: 'copywriting', img: '/img/story-dunes.jpg', icon: '✎', title: 'Copywriting',
      blurb: 'Words that sound like you and move people to act.',
      items: ['Website copy', 'Ad copy', 'Scripts', 'Blogs & articles']
    },
    {
      id: 'whatsapp-api', img: '/img/art-glow.jpg', icon: '✆', title: 'WhatsApp Business API',
      blurb: 'Reach customers where they already are, at scale and on autopilot.',
      items: ['API setup', 'Broadcast campaigns', 'Chatbots', 'CRM integration']
    }
  ],

  values: [
    { title: 'Ideas first', text: 'Every project starts with a spark — a real idea, not a template.' },
    { title: 'Results you can see', text: 'We measure what matters: leads, sales and growth.' },
    { title: 'Honest & clear', text: 'Plain language, transparent reports, no hidden surprises.' },
    { title: 'One team', text: 'Strategy, design, content and tech under one roof.' },
    { title: 'Local know-how', text: 'Rooted in Vizag and Hyderabad, working for brands everywhere.' },
    { title: 'Always learning', text: 'Platforms change weekly. We keep up so you don\'t have to.' }
  ],

  stats: [
    { value: 150, suffix: '+', label: 'Projects delivered' },
    { value: 4.9, suffix: '/5', label: 'Client rating', decimals: 1 },
    { value: 2020, suffix: '', label: 'Founded', plain: true },
    { value: 2, suffix: '', label: 'Offices — Vizag & Hyderabad' }
  ],

  // SAMPLE tiles built from images on digiyou.in — replace with real case studies.
  work: [
    { title: 'Golden Hour', cat: 'Social Media', img: '/img/work-surf.jpg' },
    { title: 'Fast Lane', cat: 'Digital Marketing', img: '/img/work-train.jpg' },
    { title: 'Halo', cat: 'Branding', img: '/img/art-halo.jpg', tall: true },
    { title: 'Workspace', cat: 'Websites', img: '/img/work-office.jpg' },
    { title: 'Frost', cat: 'Branding', img: '/img/work-ice.jpg' },
    { title: 'Portal', cat: 'Video', img: '/img/art-portal.jpg', tall: true },
    { title: 'Open Sky', cat: 'Video', img: '/img/work-sky.jpg' },
    { title: 'Afterglow', cat: 'Social Media', img: '/img/art-glow.jpg', tall: true },
    { title: 'The Room', cat: 'Websites', img: '/img/story-room.jpg' },
    { title: 'Motion Study', cat: 'Branding', img: '/img/art-motion.jpg', tall: true },
    { title: 'Dunes', cat: 'Digital Marketing', img: '/img/story-dunes.jpg' }
  ],

  differentiators: [
    { n: '01', title: 'Strategy before spend', text: 'We plan before we post or boost — so every rupee has a job.' },
    { n: '02', title: 'No jargon', text: 'You\'ll always know what we\'re doing and why.' },
    { n: '03', title: 'Made for you', text: 'Custom plans for your business, your audience, your goals.' },
    { n: '04', title: 'In it for the long run', text: 'Most of our clients stay with us month after month.' }
  ],

  process: [
    { step: 'Discover', text: 'We learn your business, audience, competitors and goals.' },
    { step: 'Plan', text: 'A clear strategy, channel mix, content plan and budget.' },
    { step: 'Create', text: 'Design, copy, video and builds — reviewed with you at every stage.' },
    { step: 'Launch', text: 'Go live across web, social, search and WhatsApp.' },
    { step: 'Grow', text: 'Track, test and improve with monthly reports you can read.' }
  ],

  faqs: [
    { q: 'What services does DigiYou offer?', a: 'Digital marketing (SEO, ads, email, content), websites and e-commerce, social media, branding, video production, graphic design, copywriting and WhatsApp Business API solutions.' },
    { q: 'Do you work with small businesses?', a: 'Yes. We work with startups, local businesses and established brands, and shape plans around each budget.' },
    { q: 'Where are you located?', a: 'We have offices in Visakhapatnam and Hyderabad, and we work with clients across India and abroad.' },
    { q: 'How soon will I see results?', a: 'Paid ads can bring enquiries within days. SEO and organic social usually take 3–6 months to build real momentum.' },
    { q: 'How long does a website take?', a: 'A typical business website takes 2–4 weeks; e-commerce and custom builds take longer depending on scope.' },
    { q: 'Do you offer monthly plans?', a: 'Yes — we offer monthly and annual retainers. Contact us and we\'ll recommend a plan that fits.' },
    { q: 'Will I get reports?', a: 'Every retainer includes a clear monthly report covering reach, leads, spend and what we\'ll do next.' }
  ]
};
