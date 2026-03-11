import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../theme/colors';

interface MovieListItemProps {
    movie: {
        id: string;
        title: string;
        year: number;
        rating: number;
        votes: string;
        image: string;
    };
    onPress: () => void;
}

export default function MovieListItem({ movie, onPress }: MovieListItemProps) {
    return (
        <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.container}>
            <Image source={{ uri: movie.image }} style={styles.poster} />

            <View style={styles.infoContainer}>
                <Text style={styles.title}>{movie.title}</Text>
                <View style={styles.detailsRow}>
                    <Text style={styles.textSecondary}>{movie.year}</Text>
                    <Icon name="star" size={14} color={COLORS.primary} style={styles.starIcon} />
                    <Text style={styles.rating}>{movie.rating.toFixed(1)}</Text>
                    <Text style={styles.votes}>{movie.votes} ratign</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginBottom: 20,
        alignItems: 'center',
    },
    poster: {
        width: 75,
        height: 110,
        borderRadius: 12,
        backgroundColor: '#333',
    },
    infoContainer: {
        marginLeft: 15,
        flex: 1,
        justifyContent: 'center',
    },
    title: {
        color: COLORS.textPrimary,
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 6,
    },
    detailsRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    textSecondary: {
        color: COLORS.textSecondary,
        fontSize: 13,
    },
    starIcon: {
        marginLeft: 15,
        marginRight: 6,
    },
    rating: {
        color: COLORS.primary,
        fontSize: 13,
        fontWeight: '600',
        marginRight: 6,
    },
    votes: {
        color: COLORS.textSecondary,
        fontSize: 13,
    },
});
