import Image from "next/image";
import nmuUniImg from "@/public/nmuuniversity.png";

export const NMUUniversityLogo = () => {
  return (
    <Image
      src={nmuUniImg}
      alt="KBC North Maharashtra University"
      width={28}
      height={28}
      className="w-full h-full object-contain p-0.5 bg-white rounded-[inherit]"
    />
  );
};

export default NMUUniversityLogo;
