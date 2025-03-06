import { color } from "framer-motion";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
function MediaViewButton({
  title,
  backgroundColor,
  borderColor,
  color1 = "white",
  color2,
  onClick,
  width = "w-full",
  icon = true
}) {
  return (
    <div
      className={`flex gap-2 lg:gap-4 rounded-full justify-between items-center px-2 py-1 sm:px-2 sm:py-2 lg:px-2 lg:py-2 2xl:px-4 2xl:py-4 w-fit w-[95%] cursor-pointer`}
      style={{
        backgroundColor: backgroundColor,
        color: color1,
        borderColor: borderColor,
        borderWidth: 2,
      }}
      onClick={onClick}
    >
      <div className="sm:font-medium text-xs sm:text-sm">
        {title}
      </div>
      {icon && <div
        className=""
      // style={{ color: backgroundColor2 }}

      >
        <FiArrowUpRight color={color2} size={20} />
        {/* <Image src={Arrow} width={20} height={20} /> */}
      </div>}
    </div>
  );
}

export default MediaViewButton;
