import Image from "next/image";
import ssvpsImg from "@/public/ssvps.png";

export const SSVPSLogo = () => {
  return (
    <Image
      src={ssvpsImg}
      alt="SSVPS College of Polytechnic, Dhule"
      width={28}
      height={28}
      className="w-full h-full object-contain p-0.5 bg-white rounded-[inherit]"
    />
  );
};

export default SSVPSLogo;
