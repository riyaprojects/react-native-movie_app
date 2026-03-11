import React, { useState } from "react";
import {
View,
Text,
TextInput,
StyleSheet,
FlatList,
SafeAreaView,
TouchableOpacity
} from "react-native";

import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { searchMovies } from "../api/tmdb";
import MovieCard from "../components/MovieCard";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../theme/colors";

export default function SearchScreen(){

const navigation:any = useNavigation();

const [query,setQuery] = useState("");
const [movies,setMovies] = useState<any[]>([]);

const handleSearch = async (text:string) => {

setQuery(text);

if(text.length > 2){

const results = await searchMovies(text);
setMovies(results);

}else{

setMovies([]);

}

};

const clearSearch = () => {
setQuery("");
setMovies([]);
};

const renderMovie = ({item}:{item:any}) => (

<MovieCard
movie={{
id:item.id,
title:item.title,
image:`https://image.tmdb.org/t/p/w500${item.poster_path}`
}}
onPress={()=>navigation.navigate("Details",{movie:item})}
/>

);

return(

<SafeAreaView style={styles.container}>

<Text style={styles.title}>Search Movies</Text>

{/* Search Bar */}

<View style={styles.searchContainer}>

<Icon name="magnify" size={22} color="#aaa" />

<TextInput
placeholder="Search any movie..."
placeholderTextColor="#888"
style={styles.searchInput}
value={query}
onChangeText={handleSearch}
/>

{query.length > 0 && (

<TouchableOpacity onPress={clearSearch}>

<Icon name="close-circle" size={20} color="#aaa" />

</TouchableOpacity>

)}

</View>

{/* Results */}{query.length === 0 ? (

<Text style={styles.empty}>
Start typing to search movies 🎬
</Text>

) : movies.length === 0 ? (

<Text style={styles.empty}>
No results found 🎬
</Text>

) : (

<FlatList
data={movies}
numColumns={2}
columnWrapperStyle={{justifyContent:"space-between", marginBottom:16}}
showsVerticalScrollIndicator={false}
renderItem={renderMovie}
keyExtractor={(item)=>item.id.toString()}
/>

)}
</SafeAreaView>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:COLORS.background,
paddingHorizontal:20
},

title:{
fontSize:28,
fontWeight:"700",
color:"#fff",
marginBottom:15
},

searchContainer:{
flexDirection:"row",
alignItems:"center",
backgroundColor:COLORS.surface,
borderRadius:12,
paddingHorizontal:12,
marginBottom:20
},

searchInput:{
flex:1,
height:45,
color:"#fff",
marginLeft:8
},

empty:{
color:"#888",
textAlign:"center",
marginTop:50,
fontSize:16
}

});