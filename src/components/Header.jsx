import '../styles/Header.css'
export default function Header({score, bestScore}){
    return(<header>
        <h2>Score: {score}</h2>
        <h2>Best Score: {bestScore}</h2>
    </header>)
}