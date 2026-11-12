import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StartScreen } from "../screens/StartScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { ProductsScreen } from "../screens/ProductsScreen";
import { DetailsScreen } from "../screens/DetailsScreen";

export  const appRoutes = () => {
    const Stack = createNativeStackNavigator();

    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen 
                    name="start"
                    component={StartScreen}
                    options={{ title: "Start" }}
                    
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