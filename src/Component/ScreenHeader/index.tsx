import { Image, TouchableOpacity, View } from "react-native"

export const ScreenHeader = () => {
    return <View style={{ height: 56 }}>
        <View style={{ paddingHorizontal: 16, flexDirection: "row", justifyContent: "space-between" }} >
            <View style={{ height: 29, width: 59 }}>
                <Image style={{ height: "100%", width: "100%" }} source={require("../../assets/Images/Logo.png")}></Image>
            </View>
            <TouchableOpacity style={{ height: 24, width: 24 }}>
                <Image style={{ height: "100%", width: "100%" }} source={require("../../assets/Images/ToggleButton.png")}></Image>
            </TouchableOpacity>
        </View>
    </View>
}