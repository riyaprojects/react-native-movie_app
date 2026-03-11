import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import FavoritesScreen from "../screens/FavoritesScreen";
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import { COLORS } from '../theme/colors';
import WatchlistScreen from "../screens/WatchlistScreen";

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');

function GlassTabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.tabBarContainer}>
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          let iconName = '';
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Search') iconName = 'magnify';
          else if (route.name === 'Favorites') iconName = 'heart';
          else if (route.name === 'Watchlist') iconName = 'bookmark';

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={index}
              onPress={onPress}
              style={styles.tabItem}
              activeOpacity={0.8}
            >
              <View style={isFocused ? styles.iconFocused : null}>
                <Icon
                  name={iconName}
                  size={28}
                  color={isFocused ? COLORS.textPrimary : COLORS.textSecondary}
                />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const PlaceholderScreen = () => <View style={{ flex: 1, backgroundColor: COLORS.background }} />;

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <GlassTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Watchlist" component={WatchlistScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 25,
    alignSelf: 'center',
    width: width * 0.85,
    height: 65,
    borderRadius: 35,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    zIndex: 999,
  },
  blurView: {
    ...StyleSheet.absoluteFillObject,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: '100%',
    paddingHorizontal: 15,
  },
  tabItem: {
    height: 50,
    width: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconFocused: {
  backgroundColor: 'rgba(255,255,255,0.08)',
  padding: 8,
  borderRadius: 20,
}
});