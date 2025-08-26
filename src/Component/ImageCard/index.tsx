import { Image, ImageBackground, StyleSheet, Text, View } from "react-native"

export const ImaageCard = ({ url, title }: { url: string, title: string }) => {
    return (
        <View style={{ flex: 1 }}>
            <View style={styles.maincontainer}>
                <Image resizeMode="contain" style={{ width: "100%", height: "100%", overflow: "visible" }} source={{ uri: url }}>
                </Image>
            </View>
            <View style={styles.titleMainContainer}>
                <Text style={styles.title}>{title}</Text>
            </View>
        </View >
    )
}

const styles = StyleSheet.create({
    maincontainer: {
        height: 166,
        borderWidth: 1,
        borderColor: "red",
        borderRadius: 12
    },
    titleMainContainer: {
        paddingTop: 8
    },
    title: {
        fontSize: 16,
        fontFamily: "Poppins-SemiBold",
        fontWeight: 700
    }
})