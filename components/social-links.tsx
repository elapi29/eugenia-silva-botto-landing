import { ImageIcon, Instagram, Mail, MessageCircle, Music } from "lucide-react";

import { siteConfig } from "@/lib/site";

const links = [
  { key: "instagram", label: "Instagram", href: siteConfig.social.instagram, icon: Instagram },
  { key: "tiktok", label: "TikTok", href: siteConfig.social.tiktok, icon: Music },
  { key: "pinterest", label: "Pinterest", href: siteConfig.social.pinterest, icon: ImageIcon },
  { key: "whatsapp", label: "WhatsApp", href: siteConfig.social.whatsapp, icon: MessageCircle },
  {
    key: "email",
    label: "Email",
    href: siteConfig.social.email ? `mailto:${siteConfig.social.email}` : "",
    icon: Mail
  }
].filter((item) => item.href);

export function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      {links.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.key}
            href={item.href}
            target={item.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
            className="inline-flex items-center gap-2 rounded-full border border-sand-700/20 bg-white/60 px-4 py-2 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-sand-500 hover:bg-white"
            aria-label={item.label}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {item.label}
          </a>
        );
      })}
    </div>
  );
}
