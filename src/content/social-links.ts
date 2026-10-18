export type SocialPlatform = "youtube" | "twitter" | "instagram" | "tiktok";

export type SocialLink = {
  label: string;
  href: string;
  platform: SocialPlatform;
};

export const socialLinks: SocialLink[] = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@asociacionhablemosclaro",
    platform: "youtube"
  },
  { label: "Instagram", href: "https://www.instagram.com/hablemos.claro.es/", platform: "instagram" },
  { label: "TikTok", href: "https://www.tiktok.com/@hablemos.claro.es", platform: "tiktok" },
  { label: "X (Twitter)", href: "https://x.com/HablemosClaroSp", platform: "twitter" }
];

export const contactEmail = "asociacionhablemosclaro@gmail.com";
