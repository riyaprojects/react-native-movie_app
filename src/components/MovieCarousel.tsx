import React, { useState } from "react";
import {
View,
Text,
Image,
StyleSheet,
Dimensions,
TouchableOpacity
} from "react-native";

import Carousel from "react-native-reanimated-carousel";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

export default function MovieCarousel({ movies }: { movies: any[] }) {

const navigation: any = useNavigation();
const [index, setIndex] = useState(0);

if (!movies || movies.length === 0) return null;

return (

<View style={styles.container}>
<Carousel
loop
autoPlay
autoPlayInterval={3500}
width={width}
height={380}

mode="parallax"
modeConfig={{
  parallaxScrollingScale: 0.9,
  parallaxScrollingOffset: 60,
}}

data={movies}
scrollAnimationDuration={900}

onSnapToItem={(i) => setIndex(i)}

renderItem={({ item }) => (
  <TouchableOpacity
    activeOpacity={0.9}
    style={styles.card}
    onPress={() => navigation.navigate("Details", { movie: item })}
  >

    <Image
      source={{
        uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`
      }}
      style={styles.image}
    />

  </TouchableOpacity>
)}
/>


<Text style={styles.year}>
{movies[index]?.release_date?.substring(0, 4)}
</Text>

<Text style={styles.title}>
{movies[index]?.title}
</Text>

<View style={styles.rating}>
<Text style={styles.ratingText}>
⭐ {movies[index]?.vote_average?.toFixed(1)}
</Text>
</View>

</View>

);
}

const styles = StyleSheet.create({

container:{
alignItems:"center",
marginTop:20,
marginBottom:30
},
card:{
alignItems:"center",
},

image:{
width:width * 0.72,
height:380,
borderRadius:28,
backgroundColor:"#333"
},

year:{
color:"#aaa",
marginTop:10
},

title:{
fontSize:26,
fontWeight:"700",
color:"#fff",
marginTop:4,
textAlign:"center"
},

rating:{
marginTop:10,
backgroundColor:"#14db7efa",
paddingHorizontal:12,
paddingVertical:6,
borderRadius:20
},

ratingText:{
fontWeight:"700",
color:"#000"
}

});