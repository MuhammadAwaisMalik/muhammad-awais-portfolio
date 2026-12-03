import { media, type UnsplashImage } from "@/data/media";

const projectSupportMap: Record<string, UnsplashImage> = {
  "mdm-control-center": media.projectSupportMdm,
  "ptcl-ufone-upaisa": media.projectSupportTelecom,
  "telenor-mfs-portals": media.projectSupportFintech,
  "lyca-mobile-self-care": media.projectSupportTelecom,
  "bsms-bulk-sms": media.projectSupportOps,
  "ericsson-connected-recycling": media.projectSupportOps,
  "maroc-telecom-wallet": media.projectSupportFintech,
};

export function getProjectSupportImage(slug: string): UnsplashImage {
  return projectSupportMap[slug] ?? media.projectSupportMdm;
}
