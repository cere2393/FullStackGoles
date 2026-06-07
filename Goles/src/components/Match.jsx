import Partido from "./Partido"
import Restart from './Restart'
import ResultText from './ResultText'

const Match = () => {

    return (
        <section id="match">
            <Partido />
            <ResultText />
            <Restart />   
        </section>
    )
}

export default Match