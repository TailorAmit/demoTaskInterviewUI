import { ImageBackground, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { ImaageCard } from "../../Component/ImageCard"
import { Header } from "../../Component/Header"
import { ScreenHeader } from "../../Component/ScreenHeader"
import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux";
import { fetchProduct } from "../../Store/Action/ProductAction"

export const Home = ({ navigation }) => {
    // const dispatch = useDispatch();

    // useEffect(() => {
    //     dispatch(fetchProduct());
    // }, [dispatch]);

    return (
        <View style={styles.mainconatiner}>
            <ScreenHeader />
            <ScrollView showsHorizontalScrollIndicator>
                <View style={styles.container1}>
                    <View style={styles.Container1MainContainer}>
                        <ImageBackground style={{}} resizeMode="cover" source={require("../../assets/Images/Left.jpg")}>
                            <View style={styles.conatiner1ImageContainer}>
                                <View style={{ paddingLeft: 10 }}>
                                    <Text style={styles.container1Text1}>
                                        Low Price
                                    </Text>
                                    <Text style={styles.container1Text2} >
                                        High Coziness
                                    </Text>
                                    <Text style={styles.container1Text3}>
                                        UPTO 50% OFF
                                    </Text>
                                    <Text style={styles.container1Text4}>
                                        Explore Items
                                    </Text>
                                </View>
                            </View>
                        </ImageBackground>
                    </View>
                    <View style={styles.Container1MainContainer}>
                        <ImageBackground style={styles.conatiner1ImageContainer} resizeMode="cover" source={require("../../assets/Images/Right.jpg")}>
                            <View style={styles.conatiner1ImageContainer}>
                                <View style={{ paddingLeft: 10 }}>
                                    <Text style={styles.container1Text1}>
                                        Low Price
                                    </Text>
                                    <Text style={styles.container1Text2}>
                                        High Coziness
                                    </Text>
                                    <Text style={styles.container1Text3}>
                                        UPTO 50% OFF
                                    </Text>
                                    <Text style={styles.container1Text4}>
                                        Explore Items
                                    </Text>
                                </View>
                            </View>
                        </ImageBackground>
                    </View>
                </View >

                <View style={{ flex: 1, marginTop: 28 }}>
                    <Header headerName="New Arrivals" />
                    <TouchableOpacity onPress={() => navigation.navigate("Details")} style={{ flex: 1, flexDirection: "row", justifyContent: "space-between" }}>
                        <View style={{ flex: 0.48 }}>
                            <ImaageCard url="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png" title="Knitted Joggers" />
                        </View>
                        <View style={{ flex: 0.48 }}>
                            <ImaageCard url="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png" title="Full Sleeve" />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate("Details")} style={{ flex: 1, flexDirection: "row", justifyContent: "space-between", marginTop: 16 }}>
                        <View style={{ flex: 0.48 }}>
                            <ImaageCard url="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png" title="Knitted Joggers" />
                        </View>
                        <View style={{ flex: 0.48 }}>
                            <ImaageCard url="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png" title="Full Sleeve" />
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={{ flex: 1, marginTop: 28 }}>
                    <Header headerName="Big Saving Zone" />
                    <TouchableOpacity onPress={() => navigation.navigate("Details")} style={{ flex: 1, flexDirection: "row", justifyContent: "space-between" }}>
                        <View style={{ flex: 0.48 }}>
                            <ImaageCard url="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png" title="Knitted Joggers" />
                        </View>
                        <View style={{ flex: 0.48 }}>
                            <ImaageCard url="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png" title="Full Sleeve" />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate("Details")} style={{ flex: 1, flexDirection: "row", justifyContent: "space-between", marginTop: 16 }}>
                        <View style={{ flex: 0.48 }}>
                            <ImaageCard url="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png" title="Knitted Joggers" />
                        </View>
                        <View style={{ flex: 0.48 }}>
                            <ImaageCard url="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png" title="Full Sleeve" />
                        </View>
                    </TouchableOpacity>
                </View >
            </ScrollView >
        </View >
    )
}

const styles = StyleSheet.create({
    mainconatiner: {
        flex: 1,
        marginTop: 60,
        paddingHorizontal: 16
    },
    container1: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between"
    },
    Container1MainContainer: {
        flex: 0.48,
        height: 112
    },
    conatiner1ImageContainer: {
        height: "100%",
        width: "100%",
    },
    offerCardMainContainer: {
        height: 166,
        borderWidth: 1,
        borderColor: "red",
        borderRadius: 12
    },
    container1Text1: {
        paddingTop: 16,
        fontSize: 6,
        fontFamily: "Poppins-Bold",
        fontWeight: 600,
        color: "white"
    },
    container1Text2: {
        paddingTop: 10,
        fontSize: 11,
        fontFamily: "Poppins-Bold",
        fontWeight: 600,
        color: "white"
    },
    container1Text3: {
        paddingTop: 2, fontSize: 5, fontFamily: "Poppins-Bold", fontWeight: 600, color: "white"
    },
    container1Text4: {
        textDecorationLine: "underline", paddingTop: 10, fontSize: 5, fontFamily: "Poppins-Bold", fontWeight: 600, color: "white"
    }
})