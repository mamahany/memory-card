import '../styles/Card.css'
export default function Card({name, img, onClick}){
    return(<div className='card' onClick={onClick}>
        <img src={img} alt={name}/>
        <h3>{name}</h3>
    </div>)
}