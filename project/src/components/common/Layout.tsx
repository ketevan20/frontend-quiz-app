import { Outlet } from "react-router-dom";
import Header from "../Header/Header";

interface LayoutProps {
  showTitle?: boolean;
}

const Layout = ({ showTitle = true }: LayoutProps) => {
  return (
    <div className="relative w-full min-h-screen bg-[rgba(244,246,250,1)] flex flex-col font-['Rubik'] p-16 max-sm:p-6 dark:bg-[rgba(49,62,81,1)]">
      <svg className="absolute top-0 left-0 text-[#EDF1F9] dark:text-[rgba(45,57,73,1)] max-sm:hidden" width="438" height="531" viewBox="0 0 438 531" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="-50.5" cy="42.5" r="416.5" stroke="currentColor" stroke-width="144" />
      </svg>
      <svg className="absolute bottom-0 right-0 text-[#EDF1F9] dark:text-[rgba(45,57,73,1)] max-md:hidden" width="540" height="608" viewBox="0 0 540 608" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="488.5" cy="488.5" r="416.5" stroke="currentColor" stroke-width="144" />
      </svg>

      <svg className="absolute z-10 top-0 left-0 text-[#EDF1F9] dark:text-[rgba(45,57,73,1)] max-w-full h-full sm:hidden" width="375" height="812" viewBox="0 0 375 812" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="-113.5" cy="323.5" r="416.5" stroke="currentColor" stroke-width="144" />
      </svg>


      <Header showTitle={showTitle} />
      <div className="z-20">
        <Outlet />
      </div>
    </div>
  )
}

export default Layout