import { useLocation } from "react-router-dom";

const Title = () => {
  const location = useLocation();
  const lastSegment = location.pathname.split("/").filter(Boolean).pop();
  console.log(lastSegment);

  let image = "";
  let title = "";
  let color = "";

  switch (lastSegment) {
    case "html":
      image = "/images/HTML.svg";
      title = "HTML";
      color = "rgba(255,241,233,1)";
      break;
    case "css":
      image = "/images/css.svg";
      title = "CSS";
      color = "rgba(224,253,239,1)";
      break;
    case "javascript":
      image = "/images/Js.svg";
      title = "JavaScript";
      color = "rgba(235,240,255,1)";
      break;
    case "accessibility":
      image = "/images/accessibility.svg";
      title = "Accessibility";
      color = "rgba(246,231,255,1)";
      break;
  }


  return (
    <div className="flex gap-6 items-center max-sm:gap-4">
        <div className={`w-14 h-14 flex items-center justify-center rounded-lg max-sm:w-10 max-sm:h-10`} style={{ backgroundColor: color }}>
            <img className="max-w-10 max-h-10" src={image} alt="" />
        </div>
        <p className="text-[rgba(49,62,81,1)] font-medium text-[28px] leading-[100%] tracking-normal max-sm:text-[18px] dark:text-[rgba(255,255,255,1)]">{title}</p>
    </div>
  )
}

export default Title