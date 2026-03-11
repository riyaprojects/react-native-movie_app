import React from "react";
import {
View,
Text,
FlatList,
StyleSheet,
SafeAreaView,
TouchableOpacity
} from "react-native";

import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useRoute, useNavigation } from "@react-navigation/native";
import MovieCard from "../components/MovieCard";
import { COLORS } from "../theme/colors";

export default function MoviesListScreen(){

const route:any = useRoute();
const navigation:any = useNavigation();

const { title, movies } = route.params;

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

{/* Header */}

<View style={styles.header}>

<TouchableOpacity
onPress={()=>navigation.goBack()}
style={styles.backButton}
>

<Icon name="arrow-left" size={26} color="#fff" />

</TouchableOpacity>

<Text style={styles.title}>
{title}
</Text>

</View>

{/* Movie List */}

<FlatList
data={movies}
numColumns={3}
renderItem={renderMovie}
keyExtractor={(item)=>item.id.toString()}
columnWrapperStyle={{
justifyContent:"space-between",
marginBottom:16
}}
contentContainerStyle={{
paddingBottom:120
}}
/>
</SafeAreaView>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:COLORS.background,
paddingHorizontal:20
},

header:{
flexDirection:"row",
alignItems:"center",
marginVertical:20
},

backButton:{
marginRight:10
},

title:{
fontSize:24,
fontWeight:"700",
color:"#fff"
}

});