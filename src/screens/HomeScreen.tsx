import React, { useEffect, useState } from "react";
import {
View,
Text,
StyleSheet,
SafeAreaView,
FlatList,
ScrollView,
TouchableOpacity
} from "react-native";


import MovieCard from "../components/MovieCard";
import MovieCarousel from "../components/MovieCarousel";

import {
fetchTrendingMovies,
fetchPopularMovies,
fetchTopRatedMovies,
fetchUpcomingMovies
} from "../api/tmdb";

import { COLORS } from "../theme/colors";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen(){

const navigation:any = useNavigation();

const [trending,setTrending]=useState<any[]>([]);
const [popular,setPopular]=useState<any[]>([]);
const [topRated,setTopRated]=useState<any[]>([]);
const [upcoming,setUpcoming] = useState<any[]>([]);

useEffect(()=>{
loadMovies();
},[]);

const loadMovies=async()=>{

const trendingData=await fetchTrendingMovies();
const popularData=await fetchPopularMovies();
const topRatedData=await fetchTopRatedMovies();
const upcomingData = await fetchUpcomingMovies();

setTrending(trendingData);
setPopular(popularData);
setTopRated(topRatedData);
setUpcoming(upcomingData);

};

const renderMovie=({item}:{item:any})=>(

<MovieCard
movie={{
id:item.id,
title:item.title,
image:`https://image.tmdb.org/t/p/w500${item.poster_path}`
}}
onPress={()=>navigation.navigate("Details",{movie:item})}
/>

);
const MovieRow = ({title,data}:{title:string,data:any}) => (

<View style={styles.section}>

<View style={styles.sectionHeader}>

<Text style={styles.sectionTitle}>{title}</Text>

<TouchableOpacity
onPress={() =>
navigation.navigate("MoviesList",{
title,
movies:data
})
}
>

<Text style={styles.seeAll}>
See All →
</Text>

</TouchableOpacity>

</View>

<FlatList
data={data}
horizontal
showsHorizontalScrollIndicator={false}
renderItem={renderMovie}
keyExtractor={(item)=>item.id.toString()}
contentContainerStyle={{paddingRight:20}}
ItemSeparatorComponent={() => <View style={{width:12}} />}
/>

</View>

);


return(

<SafeAreaView style={styles.container}>

<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{paddingBottom:120}}
>

{/* Header */}

<View style={styles.header}>

<Text style={styles.logo}>
🎬 CineVerse
</Text>

<Text style={styles.subtitle}>
Discover movies you'll love
</Text>

</View>

{/* Hero Carousel */}

<MovieCarousel movies={trending} />

{/* Trending */}

<MovieRow title="🔥 Trending" data={trending} />

{/* Popular */}

<MovieRow title="⭐ Popular" data={popular} />

{/* Top Rated */}

<MovieRow title="🏆 Top Rated" data={topRated} />
{/* Upcoming */}

<MovieRow title="🎬 Upcoming" data={upcoming} />

</ScrollView>

</SafeAreaView>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:COLORS.background
},

header:{
paddingHorizontal:20,
marginTop:10,
marginBottom:10
},

logo:{
fontSize:27,
fontWeight:"800",
color:"#fff",
letterSpacing:1
},

subtitle:{
color:"#aaa",
marginTop:4,
fontSize:15
},

section:{
marginBottom:25,
paddingHorizontal:20
},

sectionHeader:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginBottom:12
},

sectionTitle:{
fontSize:22,
fontWeight:"700",
color:"#fff"
},

seeAll:{
color:"#fff",
fontWeight:"600",
fontSize:16
}

});