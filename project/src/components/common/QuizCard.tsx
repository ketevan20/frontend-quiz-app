import { motion } from "motion/react";

type QuizCardtype = {
    color: string;
    image?: string;
    symbol?: string;
    text: string;
    isSelected?: boolean;
    onClick?: () => void;
    correctIndex?: boolean;
    isCorrect?: boolean;
    isWrong?: boolean;
    disabled?: boolean;
}

const QuizCard = ({color, image, symbol, text, isSelected, onClick, isWrong, correctIndex, isCorrect, disabled}: QuizCardtype) => {
    let background;
    if(isCorrect) background = "rgba(38,215,130,1)";
    else if(isWrong) background = "rgba(238,84,84,1)";
    else if(isSelected) background = "rgba(167,41,245,1)";
    else background = color;

    return (
        <motion.div initial={{scale: 1}} whileHover={{scale: 1.05}} whileTap={{scale: 1.08}} onClick={onClick} className={`w-full bg-white shadow-[0px_16px_40px_0px_rgba(143,160,193,0.14)] rounded-3xl p-5 flex items-center gap-8 cursor-pointer max-md:p-3 max-sm:gap-4 max-sm:rounded-xl dark:bg-[rgba(59,77,102,1)] dark:shadow-[0_16px_40px_0_rgba(49,62,81,0.14)]
            ${disabled ? 'pointer-events-none' : ''}
            ${isSelected ? 'ring-[3px] ring-[rgba(167,41,245,1)]' : 'bg-white'} 
            ${isCorrect ? 'ring-[3px] ring-[rgba(38,215,130,1)]!' : 'bg-white'} 
            ${isWrong ? 'ring-[3px] ring-[rgba(238,84,84,1)]' : 'bg-white'} `}>

                <div className="w-14 h-14 rounded-2xl flex items-center justify-center max-sm:w-10 max-sm:h-10 max-sm:rounded-md" style={{backgroundColor: background}}>
                    {image ? <img src={image} /> : <p className={`text-[rgba(98,108,127,1)] font-medium text-[28px] leading-[100%] tracking-[0%] max-sm:text-[18px] ${isSelected ? 'text-white' : 'text-[rgba(98,108,127,1)]'}`}>{symbol}</p>}
                </div>
                <p className="flex-1 text-[rgba(49,62,81,1)] font-medium text-[28px] leading-[100%] tracking-[0%] max-sm:text-[18px] dark:text-white">{text}</p>
                <div className={`w-7.5 shrink-0 flex self-center justify-end max-sm:w-6 ${correctIndex ? 'block' : 'hidden'}`}><img src="/images/correct.svg" alt="" /></div>
                <div className={`w-7.5 shrink-0 flex self-center justify-end max-sm:w-6 ${isWrong ? 'block' : 'hidden'}`}><img src="/images/errorMsg.svg" alt="" /></div>
        </motion.div>
    )
}

export default QuizCard