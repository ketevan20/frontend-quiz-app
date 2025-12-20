import { useLocation, useNavigate } from "react-router-dom"
import Button from "../components/common/Button"
import Title from "../components/common/Title";
import { motion } from "motion/react";

const ResultsPage = () => {
  const { state } = useLocation();

  const score = state?.score || 0;
  const navigate = useNavigate();
  return (
    <div className="w-full max-w-290 mx-auto flex gap-16 max-lg:flex-col">
      <div className="flex-1">
        <p className="text-[rgba(49,62,81,1)] font-light text-[64px] leading-[100%] tracking-[0%] max-sm:text-[40px] dark:text-white">Quiz completed <span className="block font-medium">You scored...</span></p>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        <motion.div initial={{scale: 0}} animate={{scale: 1}} transition={{duration: 1}} className="bg-white p-12 flex flex-col items-center justify-center gap-10 rounded-3xl dark:bg-[rgba(59,77,102,1)]">
          <Title/>
          <div className="text-center">
            <p className="text-[rgba(49,62,81,1)] font-medium text-[144px] leading-[100%] tracking-normal max-sm:text-[88px] dark:text-white">{score}</p>
            <p className="text-[rgba(98,108,127,1)] font-normal text-[24px] leading-[150%] tracking-normal mt-4 max-sm:text-[18px] dark:text-[rgba(171,193,225,1)]">Out of 10</p>
          </div>
        </motion.div>
        <Button text="Play Again" onSubmit={() => navigate("/")}/>
      </div>
    </div>
  )
}

export default ResultsPage