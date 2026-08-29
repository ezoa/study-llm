export const MINIO_BASE_URL = "http://baracah.ddns.net:9000";
export const DEFAULT_IMAGE = "/images/listings/g1-1.jpg";

export const formatImageUrl = (imageUrl?: string | null): string => {
  if (!imageUrl) return DEFAULT_IMAGE;
  
  // Si l'URL commence par "minio:9000", la remplacer par l'URL complète
  if (imageUrl.startsWith("minio:9000")) {
    return imageUrl.replace("minio:9000", MINIO_BASE_URL);
  }
  
  return imageUrl;
};

export const formatImageUrls = (images?: string[] | null): string[] => {
  if (!images || !Array.isArray(images) || images.length === 0) {
    return [DEFAULT_IMAGE];
  }
  
  return images.map(formatImageUrl);
};