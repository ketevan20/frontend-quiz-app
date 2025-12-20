import { useNavigate, useParams } from "react-router-dom"
import quizData from "../utils/quizData"
import QuizCard from "../components/common/QuizCard";
import Button from "../components/common/Button";
import { useState } from "react";
import ProgressBar from "../components/common/ProgressBar";

const QuizPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const data = quizData[id as keyof typeof quizData];
  if (!data) return <div>Quiz not found</div>;

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState(false);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [showResult, setShowResult] = useState(false);

  let isLastQuestion = index === data.length - 1;

  const question = data[index];

  function HandleSubmit() {
    if (selectedIndex === null) {
      setErrorMessage(true);
      return;
    }
    setErrorMessage(false);
    setShowResult(true);

    if (selectedIndex === question.correctAnswer) {
      setCount((prev) => prev + 1);
    }
  }

  function HandleNext() {
    setSelectedIndex(null);
    setShowResult(false);
    setIndex((prev) => prev + 1);

    if (isLastQuestion) {
      navigate(`/results/${id}`, { state: { score: count} });
      return;
    }
  }

  return (
    <div className="w-full max-w-290 mx-auto flex gap-16 max-lg:flex-col max-sm:gap-10">
      <div className="flex-1">
        <p className="italic font-normal text-[rgba(98,108,127,1)] text-[20px] leading-[150%] tracking-[0%] dark:text-[rgba(171,193,225,1)]">Question <span>{question.id}</span> of <span>{data.length}</span></p>
        <p className="text-[rgba(49,62,81,1)] font-medium text-[36px] leading-[120%] tracking-[0%] mt-6.75 max-md:mt-3 max-sm:text-[20px] dark:text-white">{question.question}</p>
        <ProgressBar index={question.id} />
      </div>

      <div className="flex-1 flex flex-col gap-6">

        {question.options.map((option, index) => {
          return <QuizCard
            key={index}
            symbol={String.fromCharCode(65 + index)}
            color="rgba(244, 246, 250, 1)"
            text={option}
            onClick={() => setSelectedIndex(index)}
            isSelected={selectedIndex === index}
            isCorrect={selectedIndex === question.correctAnswer && selectedIndex === index && showResult}
            isWrong={selectedIndex !== question.correctAnswer && selectedIndex === index && showResult}
            correctIndex={question.correctAnswer === index && showResult}
            disabled={showResult} />
        })}

        {!showResult ? (
          <Button onSubmit={HandleSubmit} text="Submit Answer" />
        ) : isLastQuestion ? (
          <Button onSubmit={HandleNext} text="Show Results" />
        ) : (
          <Button onSubmit={HandleNext} text="Next Question" />
        )}


        <div className={`flex items-center justify-center gap-3.25 max-sm:gap-2 ${errorMessage ? 'block' : 'hidden'}`}>
          <img src="/images/errorMsg.svg" alt="" />
          <p className="font-normal text-[24px] leading-[150% tracking-[0%] text-[rgba(238,84,84,1)] max-sm:text-[18px] max-sm:leading-[100%] dark:text-white">Please select an answer</p>
        </div>
      </div>
    </div>
  )
}

export default QuizPage
