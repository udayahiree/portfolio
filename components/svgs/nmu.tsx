import Image from "next/image";
import nmuLogoImg from "@/public/nmu.png";

export const NMULogo = () => {
  return (
    <Image
      src={nmuLogoImg}
      alt="NMU Study Hub"
      width={32}
      height={32}
      className="w-8 h-8 rounded-[inherit] object-contain"
    />
  );
};

export default NMULogo;
