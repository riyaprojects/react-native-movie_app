import React, { useEffect, useState } from "react";
import {
View,
Text,
Image,
ScrollView,
TouchableOpacity,
Dimensions,
StatusBar,
Linking,StyleSheet
} from "react-native";

import { useRoute, useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import LinearGradient from "react-native-linear-gradient";

import { COLORS } from "../theme/colors";
import { useFavorites } from "../context/FavoritesContext";

import {
fetchSimilarMovies,
fetchMovieCast,
fetchMovieTrailer,
fetchMovieDetails
} from "../api/tmdb";


const { width, height } = Dimensions.get("window");

export default function DetailsScreen(){

const route:any = useRoute();
const navigation:any = useNavigation();

const movie = route?.params?.movie;

const {
addFavorite,
removeFavorite,
isFavorite,
addWatchlist,
removeWatchlist,
isWatchlist
} = useFavorites();

const [similarMovies,setSimilarMovies] = useState<any[]>([]);
const [cast,setCast] = useState<any[]>([]);
const [genres,setGenres] = useState<any[]>([]);
const [runtime,setRuntime] = useState<number>(0);

if(!movie){
return(
<View style={styles.center}>
<Text style={{color:"#fff"}}>Movie not found</Text>
</View>
);
}

const favorite = isFavorite(movie.id);
const watchlisted = isWatchlist(movie.id);

const poster = movie.poster_path
? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
: "https://via.placeholder.com/500x750";

const backdrop = movie.backdrop_path
? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
: poster;

/* =========================
   LOAD DATA
========================= */

useEffect(()=>{

const loadData = async()=>{

const similar = await fetchSimilarMovies(movie.id);
setSimilarMovies(similar || []);

const castData = await fetchMovieCast(movie.id);
setCast(castData || []);

const details = await fetchMovieDetails(movie.id);

if(details){
setGenres(details.genres || []);
setRuntime(details.runtime || 0);
}

};

loadData();

},[movie.id]);

/* =========================
   UI
========================= */

return(

<View style={styles.container}>

<StatusBar barStyle="light-content" translucent backgroundColor="transparent"/>

<ScrollView showsVerticalScrollIndicator={false}>

{/* BACKDROP */}

<View style={styles.heroContainer}>

<Image source={{uri:backdrop}} style={styles.backdrop}/>

<LinearGradient
colors={["transparent",COLORS.background]}
style={styles.gradient}
/>

<View style={styles.headerButtons}>

<TouchableOpacity
onPress={()=>navigation.goBack()}
style={styles.iconButton}
>
<Icon name="arrow-left" size={24} color="#fff"/>
</TouchableOpacity>

</View>

</View>

{/* POSTER + TITLE */}

<View style={styles.posterRow}>

<Image source={{uri:poster}} style={styles.poster}/>

<View style={{flex:1}}>

<Text style={styles.title}>{movie.title}</Text>

<Text style={styles.year}>
{movie.release_date?.substring(0,4)}
</Text>

<View style={styles.ratingRow}>

<Icon name="star" size={18} color="#FFD700"/>

<Text style={styles.ratingText}>
{movie.vote_average ? movie.vote_average.toFixed(1) : "0"}/10
</Text>

</View>

{/* RUNTIME */}

<Text style={styles.runtime}>
⏱ {runtime} min
</Text>

{/* GENRES */}

<View style={styles.genreRow}>

{genres.map((g:any)=>(
<Text key={g.id} style={styles.genre}>
{g.name}
</Text>
))}

</View>

</View>

</View>

{/* ACTION BUTTONS */}

<View style={styles.actionRow}>

<TouchableOpacity
style={styles.actionButton}
onPress={()=>{
console.log("Favorite pressed", movie.id);

favorite
? removeFavorite(movie.id)
: addFavorite(movie);
}}
>

<Icon
name={favorite ? "heart" : "heart-outline"}
size={22}
color="#ff4d6d"
/>

<Text style={styles.actionText}>
{favorite ? "Unfavorite" : "Favorite"}
</Text>

</TouchableOpacity>

<TouchableOpacity
style={styles.actionButton}
onPress={()=>{
watchlisted
? removeWatchlist(movie.id)
: addWatchlist(movie);
}}
>

<Icon
name={watchlisted ? "bookmark" : "bookmark-outline"}
size={22}
color="#4dabf7"
/>

<Text style={styles.actionText}>
{watchlisted ? "Remove" : "Watchlist"}
</Text>

</TouchableOpacity>

</View>

{/* TRAILER */}

<View style={{paddingHorizontal:20}}>

<TouchableOpacity
style={styles.trailerButton}
onPress={async()=>{

const key = await fetchMovieTrailer(movie.id);

if(key){
Linking.openURL(`https://www.youtube.com/watch?v=${key}`);
}

}}
>

<Icon name="play-circle" size={24} color="#fff"/>

<Text style={styles.trailerText}>
Watch Trailer
</Text>

</TouchableOpacity>

</View>

{/* CAST */}

<View style={styles.section}>

<Text style={styles.sectionTitle}>Cast</Text>

<ScrollView horizontal showsHorizontalScrollIndicator={false}>

{cast.map((actor:any)=>{

const img = actor.profile_path
? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
: "https://via.placeholder.com/185x278";

return(

<View key={actor.id} style={styles.castCard}>

<Image source={{uri:img}} style={styles.castImage}/>

<Text style={styles.castName} numberOfLines={1}>
{actor.name}
</Text>

<Text style={styles.castCharacter} numberOfLines={1}>
{actor.character}
</Text>

</View>

);

})}

</ScrollView>

</View>

{/* OVERVIEW */}

<View style={styles.section}>

<Text style={styles.sectionTitle}>Overview</Text>

<Text style={styles.synopsisText}>
{movie.overview || "No description available"}
</Text>

</View>

{/* SIMILAR MOVIES */}

<View style={styles.section}>

<Text style={styles.sectionTitle}>Similar Movies</Text>

<ScrollView horizontal showsHorizontalScrollIndicator={false}>

{similarMovies.map((item:any)=>{

const img = item.poster_path
? `https://image.tmdb.org/t/p/w342${item.poster_path}`
: "https://via.placeholder.com/300x450";

return(

<TouchableOpacity
key={item.id}
style={styles.similarCard}
onPress={()=>navigation.push("Details",{movie:item})}
>

<Image source={{uri:img}} style={styles.similarPoster}/>

<Text style={styles.similarTitle} numberOfLines={1}>
{item.title}
</Text>

</TouchableOpacity>

);

})}

</ScrollView>

</View>

</ScrollView>

</View>

);

}

/* =========================
   STYLES
========================= */

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:COLORS.background
},

center:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"#000"
},

heroContainer:{
width:width,
height:height*0.3
},

backdrop:{
width:"100%",
height:"100%",
resizeMode:"cover"
},

gradient:{
position:"absolute",
bottom:0,
width:"100%",
height:120
},

headerButtons:{
position:"absolute",
top:40,
left:20
},

iconButton:{
backgroundColor:"rgba(0,0,0,0.4)",
width:44,
height:44,
borderRadius:22,
justifyContent:"center",
alignItems:"center"
},

posterRow:{
flexDirection:"row",
paddingHorizontal:20,
marginTop:-60
},

poster:{
width:120,
height:180,
borderRadius:12,
marginRight:16
},

title:{
fontSize:26,
fontWeight:"700",
color:"#fff"
},

year:{
color:"#aaa",
marginTop:4
},

ratingRow:{
flexDirection:"row",
alignItems:"center",
marginTop:6
},

ratingText:{
color:"#fff",
marginLeft:6,
fontWeight:"600"
},

runtime:{
color:"#aaa",
marginTop:6
},

genreRow:{
flexDirection:"row",
flexWrap:"wrap",
marginTop:6
},

genre:{
backgroundColor:"#1f1f1f",
color:"#fff",
paddingHorizontal:10,
paddingVertical:4,
borderRadius:12,
marginRight:6,
marginBottom:6,
fontSize:12
},

actionRow:{
flexDirection:"row",
paddingHorizontal:20,
marginTop:20
},

actionButton:{
flexDirection:"row",
alignItems:"center",
marginRight:25
},

actionText:{
color:"#fff",
marginLeft:6,
fontWeight:"600"
},

section:{
paddingHorizontal:20,
marginTop:20
},

sectionTitle:{
fontSize:20,
color:"#fff",
fontWeight:"600",
marginBottom:10
},

synopsisText:{
color:"#aaa",
fontSize:15,
lineHeight:22
},

castCard:{
width:90,
marginRight:12
},

castImage:{
width:90,
height:120,
borderRadius:10
},

castName:{
color:"#fff",
fontSize:13,
marginTop:4,
fontWeight:"600"
},

castCharacter:{
color:"#aaa",
fontSize:11
},

similarCard:{
width:120,
marginRight:14
},

similarPoster:{
width:120,
height:180,
borderRadius:10
},

similarTitle:{
color:"#fff",
marginTop:6,
fontSize:13
},

trailerButton:{
flexDirection:"row",
alignItems:"center",
backgroundColor:"#E50914",
paddingVertical:10,
paddingHorizontal:16,
borderRadius:8,
alignSelf:"flex-start",
marginTop:10
},

trailerText:{
color:"#fff",
fontWeight:"600",
marginLeft:4
}

});