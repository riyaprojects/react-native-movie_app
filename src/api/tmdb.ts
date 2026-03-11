const API_KEY = "62f426eaff265b662f600ca452d81b1b";
const BASE_URL = "https://api.themoviedb.org/3";

/* =========================
   TRENDING MOVIES
========================= */
export const fetchTrendingMovies = async (): Promise<any[]> => {

const res = await fetch(
`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
);

const data = await res.json();

return data.results;

};

/* =========================
   POPULAR MOVIES
========================= */
export const fetchPopularMovies = async (): Promise<any[]> => {

const res = await fetch(
`${BASE_URL}/movie/popular?api_key=${API_KEY}`
);

const data = await res.json();

return data.results;

};

/* =========================
   TOP RATED MOVIES
========================= */
export const fetchTopRatedMovies = async (): Promise<any[]> => {

const res = await fetch(
`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`
);

const data = await res.json();

return data.results;

};

/* =========================
   SEARCH MOVIES
========================= */
export const searchMovies = async (query: string): Promise<any[]> => {

const res = await fetch(
`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
);

const data = await res.json();

return data.results;

};

/* =========================
   SIMILAR MOVIES
========================= */
export const fetchSimilarMovies = async (
movieId: number
): Promise<any[]> => {

const res = await fetch(
`${BASE_URL}/movie/${movieId}/similar?api_key=${API_KEY}`
);

const data = await res.json();

return data.results;

};

/* =========================
   MOVIE CAST
========================= */
export const fetchMovieCast = async (
movieId: number
): Promise<any[]> => {

const res = await fetch(
`${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`
);

const data = await res.json();

/* return first 10 actors */
return data.cast.slice(0,10);

};
/* =========================
   MOVIE TRAILER
========================= */

export const fetchMovieTrailer = async (movieId:number) => {

const res = await fetch(
`https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=62f426eaff265b662f600ca452d81b1b`
);

const data = await res.json();

const trailer = data.results.find(
(video:any)=>video.type === "Trailer" && video.site === "YouTube"
);

return trailer?.key;

};
/* =========================
   MOVIE DETAILS
========================= */

export const fetchMovieDetails = async (movieId:number) => {

const res = await fetch(
`https://api.themoviedb.org/3/movie/${movieId}?api_key=62f426eaff265b662f600ca452d81b1b`
);

const data = await res.json();

return data;

};
/* =========================
   UPCOMING MOVIES
========================= */
export const fetchUpcomingMovies = async (): Promise<any[]> => {

const res = await fetch(
`${BASE_URL}/movie/upcoming?api_key=${API_KEY}`
);

const data = await res.json();
return data.results;

};