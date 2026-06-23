import { Cloudinary } from "@cloudinary/url-gen";

export const cld = new Cloudinary({
  cloud: {
    cloudName:
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "your-cloud-name",
  },
  url: {
    secure: true,
  },
});

export const getPublicIdFromUrl = (url: string): string => {
  if (url.includes("cloudinary.com")) {
    const matches = url.match(/\/v\d+\/(.+)\.\w+$/);
    return matches ? matches[1] : url;
  }

  return url.replace(/\.\w+$/, "");
};
