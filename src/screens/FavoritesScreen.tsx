import React from "react";
import {
View,
Text,
FlatList,
Image,
StyleSheet,
TouchableOpacity
} from "react-native";

import { useFavorites } from "../context/FavoritesContext";
import { COLORS } from "../theme/colors";
import { useNavigation } from "@react-navigation/native";

export default function FavoritesScreen(){

const { favorites } = useFavorites();
const navigation:any = useNavigation();

return(

<View style={styles.container}>

<Text style={styles.title}>Favorites</Text>

{favorites.length === 0 ? (

<Text style={styles.empty}>No favorite movies yet</Text>

) : (

<FlatList
data={favorites}
keyExtractor={(item)=>item.id.toString()}

renderItem={({item})=>{

const img = item.poster_path
? `https://image.tmdb.org/t/p/w342${item.poster_path}`
: "https://via.placeholder.com/300x450";

return(

<TouchableOpacity
style={styles.card}
activeOpacity={0.8}
onPress={()=>navigation.navigate("Details",{movie:item})}
>

<Image source={{uri:img}} style={styles.poster} />

<Text style={styles.movieTitle}>{item.title}</Text>

</TouchableOpacity>

);

}}
/>

)}

</View>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:COLORS.background,
padding:20
},

title:{
fontSize:28,
fontWeight:"700",
color:"#fff",
marginBottom:20
},

empty:{
color:"#aaa",
textAlign:"center",
marginTop:40
},

card:{
flexDirection:"row",
alignItems:"center",
marginBottom:15
},

poster:{
width:60,
height:90,
borderRadius:6,
marginRight:12
},

movieTitle:{
color:"#fff",
fontSize:16
}

});