import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

interface CastMemberProps {
    member: {
        id: string;
        image: string;
        name: string;
    };
}

export default function CastMember({ member }: CastMemberProps) {
    return (
        <View style={styles.container}>
            <Image source={{ uri: member.image }} style={styles.image} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginRight: 15,
    },
    image: {
        width: 85,
        height: 100,
        borderRadius: 15,
        backgroundColor: '#333',
    },
});
