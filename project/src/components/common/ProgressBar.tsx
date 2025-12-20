type ProgressBarType = {
    index: number;
}
const ProgressBar = ({index}: ProgressBarType) => {
  return (
    <div className="w-full bg-white p-1 rounded-2xl mt-41 max-lg:mt-10 max-sm:mt-6 dark:bg-[rgba(59,77,102,1)]">
        <div className="bg-[rgba(167,41,245,1)] h-2 rounded-2xl" style={{width: `${(index) * 10}%`}}></div>
    </div>
  )
}

export default ProgressBar