import MovieCard from '../components/MovieCard'
import  "../css/Home.css"


const MovieList = [
    {id:1,title:"The Truman Show",releaseDate:"1998"},
    {id:2,title:"The Matrix",releaseDate:"1998"},
    {id:3,title:"Terminator",releaseDate:"1995"}
]

function Home() {

    const handleSearch = () => {
        alert("Debug")
    }

    return (
        <>
            <div className="home">
                <form onSubmit={handleSearch} className="search-form">
                    <input
                        type="text"
                        placeholder="Movie Name"
                        className="search-input"
                    />
                    <button className="search-button">Submit</button>
                </form>
                <div className="movies-grid">
                    {MovieList.map((movie) => (<MovieCard movie={movie} key={movie.id}/>))}
                </div>
            </div>

        </>
    )
}

export default Home
