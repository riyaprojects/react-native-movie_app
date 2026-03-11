import React, { createContext, useContext, useState } from "react";

const FavoritesContext = createContext<any>(null);

export const FavoritesProvider = ({ children }: any) => {

const [favorites,setFavorites] = useState<any[]>([]);
const [watchlist,setWatchlist] = useState<any[]>([]);

/* FAVORITES */

const addFavorite = (movie:any)=>{
setFavorites(prev=>{
const exists = prev.find(m => m.id === movie.id);
if(exists) return prev;
return [...prev, movie];
});
};

const removeFavorite = (id:number)=>{
setFavorites(prev => prev.filter(m => m.id !== id));
};

const isFavorite = (id:number)=>{
return favorites.some(m => m.id === id);
};

/* WATCHLIST */

const addWatchlist = (movie:any)=>{
setWatchlist(prev=>{
const exists = prev.find(m => m.id === movie.id);
if(exists) return prev;
return [...prev, movie];
});
};

const removeWatchlist = (id:number)=>{
setWatchlist(prev => prev.filter(m => m.id !== id));
};

const isWatchlist = (id:number)=>{
return watchlist.some(m => m.id === id);
};

return(

<FavoritesContext.Provider
value={{
favorites,
watchlist,
addFavorite,
removeFavorite,
isFavorite,
addWatchlist,
removeWatchlist,
isWatchlist
}}
>

{children}

</FavoritesContext.Provider>

);

};

export const useFavorites = () => useContext(FavoritesContext);