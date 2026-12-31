import { SITE_URL } from "@/lib/site";

export default function sitemap() {
  return ["/terms-of-service", "/request-data-deletion", "/privacy-policy.html"].map((path) => ({
    url: SITE_URL + path,
  }));
}
