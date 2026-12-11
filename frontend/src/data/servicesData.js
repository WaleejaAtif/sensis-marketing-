const serviceAssets = import.meta.glob(
  "../assets/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true, import: "default" }
);

const getAsset = (baseName) => {
  const extensions = ["png", "jpg", "jpeg", "webp", "PNG", "JPG", "JPEG", "WEBP"];
  for (const ext of extensions) {
    const match = serviceAssets[`../assets/${baseName}.${ext}`];
    if (match) return match;
  }
  return "";
};

export const servicesData = [
  {
    id: 1,
    number: "01",
    title: "Creative & Designing",
    category: "Creative & Production",
    description:
      "Brand identities, logos, brochures, posters, packaging and creative campaigns.",
    gallery: [
      {
        title: "Brand Logo & Identity Concept",
        tag: "Logo & Identity",
        image:
          "https://i.pinimg.com/736x/95/9d/71/959d714bfc1120267b51e99edca1eb42.jpg",
      },
      {
        title: "Creative Direction & Concept Art",
        tag: "Creative",
        image: getAsset("creative-brain"),
      },
      {
        title: "Campaign Poster & Print Mockup",
        tag: "Poster & Print",
        image: getAsset("design-print"),
      },
      {
        title: "Brand Strategy & Campaign Key Art",
        tag: "Campaigns",
        image: getAsset("vision-target"),
      },
    ],
  },
  {
    id: 2,
    number: "02",
    title: "Print Media",
    category: "Print, Electronic & Outdoor",
    description:
      "Newspaper and magazine advertising, copywriting and media planning.",
    gallery: [
      {
        title: "Print & Editorial Showcase",
        tag: "Print Ad",
        image:
          "https://i.pinimg.com/736x/bb/85/bf/bb85bfa616309c99afd7f8836fa92186.jpg",
      },
      {
        title: "Newspaper & Magazine Ad Layout",
        tag: "Press Ad",
        image: getAsset("design-print"),
      },
      {
        title: "Editorial Campaign & Copy Direction",
        tag: "Media Plan",
        image: getAsset("creative-brain"),
      },
    ],
  },
  {
    id: 3,
    number: "03",
    title: "Electronic Media",
    category: "Print, Electronic & Outdoor",
    description:
      "Television, radio, cable advertising and broadcasting solutions.",
    gallery: [
      {
        title: "Broadcast & Electronic Media Campaign",
        tag: "Broadcast",
        image:
          "https://i.pinimg.com/736x/06/c1/a1/06c1a184459416c094ba5317824106cf.jpg",
      },
      {
        title: "TV & Cable Broadcast Production",
        tag: "TV / Cable",
        image: getAsset("audio-video"),
      },
      {
        title: "Cross-Channel Media Reach Plan",
        tag: "Media Plan",
        image: getAsset("strategy"),
      },
    ],
  },
  {
    id: 4,
    number: "04",
    title: "Outdoor Media",
    category: "Print, Electronic & Outdoor",
    description:
      "Billboards, transit advertising, banners, signage and branding.",
    gallery: [
      {
        title: "Outdoor Display & Signage Campaign",
        tag: "Outdoor",
        image:
          "https://i.pinimg.com/1200x/da/72/e2/da72e23ee01f53cf91641c5246c4929d.jpg",
      },
      {
        title: "Outdoor Billboard Campaign",
        tag: "Billboard",
        image: getAsset("outdoor-billboard"),
      },
      {
        title: "Transit & Fleet Branding",
        tag: "Transit Media",
        image: getAsset("outdoor-transit"),
      },
    ],
  },
  {
    id: 5,
    number: "05",
    title: "Audio & Video Production",
    category: "Creative & Production",
    description:
      "Commercials, documentaries, animations, jingles and video content.",
    gallery: [
      {
        title: "Video & Commercial Production",
        tag: "Production",
        image:
          "https://i.pinimg.com/736x/85/ba/01/85ba012b4fed67be8cf7789afb4d20c7.jpg",
      },
      {
        title: "Commercial Shoot & Video Edit",
        tag: "TVC / Video",
        image: getAsset("audio-video"),
      },
      {
        title: "Creative Storyboard & Animation Concept",
        tag: "Animation",
        image: getAsset("creative-brain"),
      },
    ],
  },
  {
    id: 6,
    number: "06",
    title: "Event Management",
    category: "Strategy, Events & Promo",
    description:
      "Product launches, conferences, exhibitions, concerts and roadshows.",
    gallery: [
      {
        title: "Live Concert & Event Activation",
        tag: "Concert",
        image: getAsset("event-concert"),
      },
      {
        title: "Stage & Event Production",
        tag: "Stage Setup",
        image: getAsset("event-stage"),
      },
      {
        title: "Banquet & Venue Styling",
        tag: "Banquet & Venue",
        image: getAsset("event-banquet"),
      },
      {
        title: "Signature Venue Setup",
        tag: "Venue",
        image: getAsset("event-venue"),
      },
    ],
  },
  {
    id: 7,
    number: "07",
    title: "Promotional Materials",
    category: "Strategy, Events & Promo",
    description:
      "Corporate gifts, branded merchandise, stationery and giveaways.",
    gallery: [
      {
        title: "Corporate Gifts & Branded Giveaways",
        tag: "Promotional",
        image:
          "https://i.pinimg.com/736x/a8/cd/65/a8cd6505196593f46dd6335681fc53d0.jpg",
      },
      {
        title: "Branded Merchandise & Print Collateral",
        tag: "Merchandise",
        image: getAsset("design-print"),
      },
      {
        title: "Corporate Event & Hospitality Kit",
        tag: "Giveaways",
        image: getAsset("event-banquet"),
      },
    ],
  },
  {
    id: 8,
    number: "08",
    title: "Strategy & Research",
    category: "Strategy, Events & Promo",
    description:
      "Market research, audience insights, customer segmentation and strategy.",
    gallery: [
      {
        title: "Market Insights & Research Brief",
        tag: "Research",
        image:
          "https://i.pinimg.com/736x/68/c1/b3/68c1b3da8a5bc2b6d364b11c5159721d.jpg",
      },
      {
        title: "Market & Consumer Research",
        tag: "Insights",
        image: getAsset("research"),
      },
      {
        title: "Brand & Campaign Strategy",
        tag: "Strategy",
        image: getAsset("strategy"),
      },
    ],
  },
  {
    id: 9,
    number: "09",
    title: "Social Media",
    category: "Creative & Production",
    description:
      "Digital campaigns and creative social media communication.",
    gallery: [
      {
        title: "Social Media Campaign Visuals",
        tag: "Social Media",
        image:
          "https://i.pinimg.com/1200x/8f/b2/0d/8fb20d3763f4107bd6bf4cf5d2e78516.jpg",
      },
      {
        title: "Creative Social Campaign Visuals",
        tag: "Campaigns",
        image: getAsset("creative-brain"),
      },
      {
        title: "Short-Form Video & Social Content",
        tag: "Video Content",
        image: getAsset("audio-video"),
      },
    ],
  },
  {
    id: 10,
    number: "10",
    title: "Branding & Printing",
    category: "Creative & Production",
    description:
      "Brand development, institutional advertising and printed collateral.",
    gallery: [
      {
        title: "Brand Collateral & Print Showcase",
        tag: "Branding & Print",
        image:
          "https://i.pinimg.com/1200x/52/fe/1c/52fe1cff8222d32a90ae834be99b381b.jpg",
      },
      {
        title: "Brand Target & Identity System",
        tag: "Branding",
        image: getAsset("vision-target"),
      },
      {
        title: "Printed Collateral & Packaging",
        tag: "Printing",
        image: getAsset("design-print"),
      },
    ],
  },
];