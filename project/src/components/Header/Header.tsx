import Title from "../common/Title"
import Toggle from "../Toggle/Toggle"

type HeadersType = {
  showTitle?: boolean;
}

const Header = ({ showTitle = false }: HeadersType) => {
  return (
    <div className="w-full z-20 max-w-290 mx-auto flex items-center justify-between mb-21.25 max-sm:mb-16">
      <div>
        {showTitle && <Title />}
      </div>
      <Toggle />
    </div>
  )
}

export default Header