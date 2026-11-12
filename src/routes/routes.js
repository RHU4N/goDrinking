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
            <Stack.Navigator>
                <Stack.Screen
                    name="start"
                    component={StartScreen}
                    options={{headerShown: false }}
                />
                <Stack.Screen
                    name="home"
                    component={HomeScreen}
                    options={{headerShown: false }}
                />
                <Stack.Screen
                    name="products"
                    component={ProductsScreen}
                    options={{headerShown: false }}
                />
                <Stack.Screen
                    name="details"
                    component={DetailsScreen}
                    options={{headerShown: false }}
                /> 
              </Stack.Navigator>
        </NavigationContainer>
    )
}