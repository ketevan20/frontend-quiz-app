import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import QuizPage from "./pages/QuizPage"
import ResultsPage from "./pages/ResultsPage"
import Layout from "./components/common/Layout"

const App = () => {
  return (
    <div>
      <Routes>
      <Route element={<Layout showTitle={false} />}>
        <Route path="/" element={<HomePage />} />
      </Route>
      
      <Route element={<Layout showTitle={true} />}>
        <Route path="/quiz/:id" element={<QuizPage />} />
        <Route path="/results/:id" element={<ResultsPage />} />
      </Route>
    </Routes>
    </div>
  )
}

export default App