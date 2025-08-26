import { DetailsScreen } from "../pages/DetailsScreen"
import { Home } from "../pages/Home"
import { createNativeStackNavigator } from "@react-navigation/native-stack"

const NavigationArray = [
    {
        Screen: "Home",
        Component: Home
    },
    {
        Screen: "Details",
        Component: DetailsScreen
    }
]


const Stack = createNativeStackNavigator();
export const AppNavigation = () => {
    return (
        <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
                headerShown: false
            }}
        >
            {NavigationArray.map((item) => (
                <Stack.Screen
                    key={item.Screen}
                    name={item.Screen}
                    component={item.Component}
                />
            ))}
        </Stack.Navigator>
    )
}