export interface UnsplashImage {
  id: string;
  src: string;
  alt: string;
  photographer: string;
  photographerUrl: string;
  unsplashUrl: string;
}

const UTM = "utm_source=muhammad_awais_portfolio&utm_medium=referral";

function unsplashImage({
  id,
  photoPath,
  alt,
  photographer,
  username,
  width = 1600,
}: {
  id: string;
  photoPath: string;
  alt: string;
  photographer: string;
  username: string;
  width?: number;
}): UnsplashImage {
  return {
    id,
    src: `https://images.unsplash.com/${photoPath}?auto=format&fit=crop&w=${width}&q=80`,
    alt,
    photographer,
    photographerUrl: `https://unsplash.com/@${username}?${UTM}`,
    unsplashUrl: `https://unsplash.com/photos/${id}?${UTM}`,
  };
}

export const media = {
  heroWorkspace: unsplashImage({
    id: "XJXWbfSo2f0",
    photoPath: "photo-1498050108023-c5249f4df085",
    alt: "Laptop on a wooden desk with code editor open in a modern workspace",
    photographer: "Christopher Gower",
    username: "cgower",
    width: 1800,
  }),
  aboutCoding: unsplashImage({
    id: "fIq0tET6kmc",
    photoPath: "photo-1461749280684-dccba630e2f6",
    alt: "Close-up of code displayed on a monitor in a focused development environment",
    photographer: "Kevin Canlas",
    username: "kevin_canlas",
    width: 1400,
  }),
  aboutOffice: unsplashImage({
    id: "5fNmWej4tAA",
    photoPath: "photo-1497366216548-37526070297c",
    alt: "Bright modern office interior with desks and natural light",
    photographer: "Nastuh Abootalebi",
    username: "nastuh",
    width: 1400,
  }),
  experienceCollab: unsplashImage({
    id: "7eKlqPvQY9k",
    photoPath: "photo-1497366811353-6870744d04b2",
    alt: "Clean modern office interior with soft daylight and structured geometry",
    photographer: "Nastuh Abootalebi",
    username: "nastuh",
    width: 1600,
  }),
  experienceDesk: unsplashImage({
    id: "IicyiaPYGGI",
    photoPath: "photo-1487958449943-2429e8be8625",
    alt: "White geometric building facade with strong architectural rhythm",
    photographer: "Lance Anderson",
    username: "lanceanderson",
    width: 1600,
  }),
  accentArchitecture: unsplashImage({
    id: "QckxruozjRg",
    photoPath: "photo-1486406146926-c627a92ad1ab",
    alt: "Abstract glass architecture facade with cinematic perspective",
    photographer: "Sean Pollock",
    username: "seanpollock",
    width: 1800,
  }),
  accentTexture: unsplashImage({
    id: "Q1p7bh3SHj8",
    photoPath: "photo-1451187580459-43490279c0fa",
    alt: "Abstract view of Earth from space representing digital networks",
    photographer: "NASA",
    username: "nasa",
    width: 1600,
  }),
  projectSupportMdm: unsplashImage({
    id: "iar-afB0QQw",
    photoPath: "photo-1555066931-4365d14bab8c",
    alt: "Dark cinematic coding screen supporting enterprise dashboard storytelling",
    photographer: "Clément Hélardot",
    username: "clemhlrdt",
    width: 1400,
  }),
  projectSupportTelecom: unsplashImage({
    id: "m_HRfLhgABo",
    photoPath: "photo-1516321318423-f06f85e504b3",
    alt: "Person working on a laptop in a soft editorial technology setting",
    photographer: "John Schnobrich",
    username: "johnschno",
    width: 1400,
  }),
  projectSupportFintech: unsplashImage({
    id: "L8KQIPCODV8",
    photoPath: "photo-1563986768609-322da13575f3",
    alt: "Smartphone and laptop representing digital payments and mobile finance",
    photographer: "CardMapr.nl",
    username: "cardmapr",
    width: 1400,
  }),
  projectSupportOps: unsplashImage({
    id: "npxXWgQ33ZQ",
    photoPath: "photo-1504639725590-34d0984388bd",
    alt: "Developer reviewing analytics on dual monitors in a dim workspace",
    photographer: "James Harrison",
    username: "juskteez",
    width: 1400,
  }),
} as const;

export const unsplashHome = `https://unsplash.com/?${UTM}`;
