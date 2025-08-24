export const fetchmovies=async(searchtext, moviecallback, errorcallback)=>{
    try{
        const response =await fetch(`http://www.omdbapi.com/?s=${searchtext}&apikey=be369dc4&type=movie`);
        const data=await response.json();

    
    if(data.Response==='True'){
        const moviedetail=data.Search.map((movie)=> fetchmoviedetails(movie.imdbID, errorcallback));
        const moviepromeises=await Promise.all(moviedetail);
        moviecallback(moviepromeises);
    
    }
    else{
        moviecallback([]);
        errorcallback(data.Error);
    }
}

    catch(error){
        
        errorcallback("Failed to fetch movies");
    }

}


 async function fetchmoviedetails(imdbID, errorcallback){
    try{
        const response = await fetch(`http://www.omdbapi.com/?i=${imdbID}&plot=full&apikey=be369dc4`);
        const data = await response.json();
        if(data.Response ==="True"){
            return data;
        }
        else{
            throw new Error(data.Error);
        }

    }
    catch(error){
        console.error("Error fetching movie details:", error);
        errorcallback("Failed to fetch movie details");
        return null;

    }
 };

 