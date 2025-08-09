import MovieCard from "../components/MovieCard";
function Home() {
    const movies =[
        {id:1,title:"John Wick", release_date:"2025"},
        {id:2,title:"Bahubali", release_date:"2020"},
        {id:3,title:"KGF", release_date:"2017"},
        {id:4,title:"Aashiqui", release_date:"2013"},
        {id:5,title:"YJHD", release_date:"2014"},
        {id:6,title:"Bagban", release_date:"1999"},
    ]
    return (    
        <>
            <div className="home">
                <div className="movies-grid">
                    {movies.map(movie => <MovieCard movie={movie} key={movie.id}/>)}
                </div>
            </div>
        </>
    );
}

export default Home;