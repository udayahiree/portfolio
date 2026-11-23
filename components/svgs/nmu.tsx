import Image from "next/image";
import nmuLogoImg from "@/public/nmu.png";

export const NMULogo = ({ className }: { className?: string } = {}) => {
  return (
    <Image
      src={nmuLogoImg}
      alt="NMU Study Hub"
      width={32}
      height={32}
      className={className || "w-8 h-8 rounded-[inherit] object-contain"}
    />
  );
};

export default NMULogo;
