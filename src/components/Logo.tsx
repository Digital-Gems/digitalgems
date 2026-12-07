import LOGO_SRC from "@/assets/logo";
import LOGO_LIGHT_SRC from "@/assets/logo-light";

interface LogoProps {
  className?: string;
}

const Logo = ({ className = "" }: LogoProps) => (
  <>
    <img
      src={LOGO_SRC}
      alt="Digital Gems"
      className={`logo-dark ${className}`}
      style={{ mixBlendMode: "screen", filter: "brightness(1.1)" }}
    />
    <img src={LOGO_LIGHT_SRC} alt="Digital Gems" className={`logo-light ${className}`} />
  </>
);

export default Logo;
