import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "react-native";

import AppNavigator from "./src/navigation/AppNavigator";
import { FavoritesProvider } from "./src/context/FavoritesContext";


export default function App() {

return(

<GestureHandlerRootView style={{flex:1,backgroundColor:"#16181E"}}>

<StatusBar barStyle="light-content" backgroundColor="#16181E"/>

<FavoritesProvider>

<NavigationContainer>
<AppNavigator/>
</NavigationContainer>

</FavoritesProvider>

</GestureHandlerRootView>

);

}
