import HomeCard from "../components/common/HomeCard"

const HomePage = () => {
    return (
        <div className="w-full max-w-290 mx-auto flex gap-16 max-lg:flex-col">
            <div className="flex-1">
                <p className="text-[rgba(49,62,81,1)] font-light text-[64px] leading-[100%] tracking-[0%] max-sm:text-[40px] dark:text-white">Welcome to the <span className="block font-medium">Frontend Quiz!</span></p>
                <p className="italic font-normal text-[rgba(98,108,127,1)] text-[20px] leading-[150%] tracking-[0%] mt-12 max-md:mt-4 dark:text-[rgba(171,193,225,1)]">Pick a subject to get started.</p>
            </div>

            <div className="flex-1 flex flex-col gap-6">
                <HomeCard path="/quiz/html" color="rgba(255, 241, 233, 1)" text="HTML" image="/images/HTML.svg"/>
                <HomeCard path="/quiz/css" color="rgba(224, 253, 239, 1)" text="CSS" image="/images/css.svg"/>
                <HomeCard path="/quiz/javascript" color="rgba(235, 240, 255, 1)" text="Javascript" image="/images/Js.svg"/>
                <HomeCard path="/quiz/accessibility" color="rgba(246, 231, 255, 1)" text="Accessibility" image="/images/accessibility.svg"/>
            </div>
        </div>
    )
}

export default HomePage
// bg-[rgba(255,241,233,1)]