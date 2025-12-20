import { Link } from "react-router-dom"
import QuizCard from "./QuizCard"

type HomeCardType = {
    path?: string;
    color: string;
    text: string;
    image?: string
    symbol?: string
}
const HomeCard = ({path, color, text, image, symbol}: HomeCardType) => {
    return (
        <Link to={path ? path : ''} className="focus:outline-0">
            <QuizCard color={color} text={text} image={image} symbol={symbol}/>
        </Link>
    )
}

export default HomeCard