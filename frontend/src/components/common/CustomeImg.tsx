import { formatImageUrl } from "@/utils/imageUtils";
import Image, { ImageProps } from "next/image";

// interface CustomImgProps extends Omit<ImageProps, "src"> {
//   src?: string | null;
// }

// export const CustomImg: React.FC<CustomImgProps> = ({
//   src,
//   alt,
//   ...props
// }) => {
//   const formattedSrc = formatImageUrl(src);

//   return <Image src={formattedSrc} alt={alt || ""} {...props} />;
// };

// export default CustomImg;



interface CustomImgProps extends Omit<ImageProps, "src"> {
  src?: string | null;
  ratio?: "16/9" | "4/3" | "1/1";
}

export const CustomImg: React.FC<CustomImgProps> = ({
  src,
  alt,
  ratio = "16/9",
  className = "",
  ...props
}) => {
  const formattedSrc = formatImageUrl(src);

  return (
    <div className={`image-wrapper ${ratio.replace("/", "-")} ${className}`}>
      <Image 
        src={formattedSrc} 
        alt={alt || ""} 
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
        {...props}
      />
      <style jsx>{`
        .image-wrapper {
          position: relative;
          width: 100%;
          overflow: hidden;
        }
        .image-wrapper.16-9 {
          padding-bottom: 56.25%; /* 16:9 */
        }
        .image-wrapper.4-3 {
          padding-bottom: 75%; /* 4:3 */
        }
        .image-wrapper.1-1 {
          padding-bottom: 100%; /* 1:1 */
        }
      `}</style>
    </div>
  );
};