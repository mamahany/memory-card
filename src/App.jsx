import { useState, useEffect } from 'react'
import Card from './components/Card.jsx'
import Header  from './components/Header.jsx';
import './App.css'

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [clickedPokemons, setClickedPokemons] = useState(new Set());
  const [score, setScore] =  useState(0);
  const [bestScore, setBestScore] = useState(0);
  const pokeCount = 9;

  function gameOver(currentScore=score){
    if(currentScore === pokeCount){
      alert('You won')
    }else{
      alert(`You Lost score is ${score}`);
    }
    setScore(0);
    setClickedPokemons(new Set())
    const shuffled = shuffleArray(pokemonList);
    setPokemonList(shuffled);
  }

  function onCardClick(name){
    if(clickedPokemons.has(name)){
      gameOver();
      return;
    }
    else{
      setScore(prevScore => prevScore + 1);
      if(score + 1 > bestScore){
        setBestScore(score + 1);
      }
      if (score + 1 === pokeCount) {
        gameOver(score + 1); 
        return;
      }
      const updatedSet = new Set(clickedPokemons);
      updatedSet.add(name);
      setClickedPokemons(updatedSet);
      const shuffled = shuffleArray(pokemonList);
      setPokemonList(shuffled);
    }
  }
  useEffect(
    ()=>{
      async function fetchData(){
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${pokeCount}`);
        const data = await res.json()
        const detailedData = await Promise.all(
          data.results.map(async pokemon=>{
            const res = await fetch(pokemon.url);
            return await res.json();
          })
        )
        const finalData = detailedData.map(p=>({
          name:p.name,
          image:p.sprites.front_default,
        }))
        setPokemonList(shuffleArray(finalData))
      }
      fetchData();
    }
  ,[])
  return (
    <>
    <Header score={score} bestScore={bestScore}/>
    <main>
    {pokemonList.map(p=>(
      <Card key={p.name} img={p.image} name={p.name} isClicked={false} onClick={()=>onCardClick(p.name)}/>
    ))}
    </main>
    </>
  )
}

export default App
