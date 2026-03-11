import React from "react";
import {
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from "react-native";

type Props = {
  movie: {
    id: number;
    title: string;
    image: string;
  };
  onPress: () => void;
};

export default function MovieCard({ movie, onPress }: Props) {

  return (

    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={onPress}
    >

      <Image
        source={{ uri: movie.image }}
        style={styles.poster}
      />

      <Text
        style={styles.title}
        numberOfLines={1}
      >
        {movie.title}
      </Text>

    </TouchableOpacity>

  );

}

const styles = StyleSheet.create({

  card:{
    width:120,
    marginBottom:10
  },

  poster:{
    width:120,
    height:180,
    borderRadius:10
  },

  title:{
    color:"#fff",
    marginTop:6,
    fontSize:13,
    fontWeight:"500"
  }

});