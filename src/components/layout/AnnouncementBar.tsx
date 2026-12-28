import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  return (
    <div className="bg-sage-700 text-cream">
      <p className="container-page py-2.5 text-center text-xs tracking-wide text-pretty sm:text-[0.8125rem]">
        {siteConfig.announcement}
      </p>
    </div>
  );
}
