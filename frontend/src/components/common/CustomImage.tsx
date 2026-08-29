import { formatImageUrl } from "@/utils/imageUtils";
import Image, { ImageProps } from "next/image";

interface CustomImageProps extends Omit<ImageProps, "src"> {
  src?: string | null;
}

export const CustomImage: React.FC<CustomImageProps> = ({
  src,
  alt,
  ...props
}) => {
  const formattedSrc = formatImageUrl(src);

  return <Image src={formattedSrc} alt={alt || ""} {...props} />;
};

export default CustomImage;
