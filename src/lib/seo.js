import { TWITTER_URL } from "../constants/env";
import { absoluteSiteUrl } from "./site-url";

export const OWNER_NAME = "Daniel Wambua";
export const SITE_NAME = `${OWNER_NAME} | Cybersecurity Portfolio`;
export const SITE_DESCRIPTION =
  "Daniel Wambua, known as Havoc, is a cybersecurity researcher and software developer. Explore his security projects, technical work, and interactive macOS portfolio.";

const previewImage = absoluteSiteUrl("/og-image/havoc.webp");
const twitterHandle = new URL(TWITTER_URL).pathname.split("/").filter(Boolean)[0];

export function pageMetadata({ path = "/", title = SITE_NAME, description = SITE_DESCRIPTION }) {
  const socialTitle = title === SITE_NAME ? title : `${title} | ${OWNER_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: absoluteSiteUrl(path) },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: absoluteSiteUrl(path),
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [
        {
          url: previewImage,
          width: 600,
          height: 563,
          alt: "Daniel Wambua, cybersecurity researcher and software developer",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [previewImage],
      creator: twitterHandle ? `@${twitterHandle}` : undefined,
    },
  };
}
