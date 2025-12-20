import { motion } from "motion/react";

type ButtonType = {
    text: string;
    onSubmit: () => void;
}

const Button = ({text, onSubmit}: ButtonType) => {
  return (
    <motion.div initial={{scale: 1, backgroundColor: 'rgba(167, 41, 245, 1)'}} whileHover={{scale: 1.05, backgroundColor: '#a729f596'}} whileTap={{scale: 1.08}} onClick={onSubmit} className="w-full text-center rounded-3xl p-8 shadow-[0px_16px_40px_0px_rgba(143,160,193,0.14)] text-white font-medium text-[28px] leading-[100%] tracking-[0%] max-sm:rounded-xl max-sm:text-[18px] max-sm:p-4.5">{text}</motion.div>
  )
}

export default Button