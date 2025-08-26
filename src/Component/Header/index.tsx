import { StyleSheet, Text, View } from "react-native"

export const Header = ({ headerName }: { headerName: string }) => {
    return <View style={headerStyle.mainConatiner}>
        <View style={headerStyle.sideBorder}></View>
        <View>
            <Text style={headerStyle.headerName}> {headerName}</Text>
        </View>
    </View >
}
const headerStyle = StyleSheet.create({
    mainConatiner: {
        height: 30,
        flexDirection: "row",
        alignItems: "center"
    },
    sideBorder: {
        borderLeftWidth: 5, borderColor: "#8A33FD", height: "50%", paddingTop: 4,
    },
    headerName: {
        fontSize: 20,
        fontFamily: "Poppins-SemiBold",
        fontWeight: 600
    }

})