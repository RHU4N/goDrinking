import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { StartScreen } from "../screens/StartScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { ProductsScreen } from "../screens/ProductsScreen";
import { DetailsScreen } from "../screens/DetailsScreen";

export default function AppRoutes() {
    const Stack = createNativeStackNavigator();
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="start" screenOptions={{headerShown: false}}>
                <Stack.Screen
                    name="start"
                    component={StartScreen}
                />
                <Stack.Screen
                    name="home"
                    component={HomeScreen}
                />
                <Stack.Screen
                    name="products"
                    component={ProductsScreen}
                />
                <Stack.Screen
                    name="details"
                    component={DetailsScreen}
                /> 
              </Stack.Navigator>
        </NavigationContainer>
    )
}