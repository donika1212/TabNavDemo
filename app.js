import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";

import HomeScreen from "./screens/HomeScreen";
import ProfileScreen from "./screens/ProfileScreen";
import SettingsScreen from "./screens/SettingsScreen";

//Tab.Navigator -> the container for all the tabs
//Tab.screen -> one individual tab

const tab = createBottomTabNavigator();

export default function App(){
    return(
        <NavigationContainer>
            <TabActions.Navigator
                screenOptions={{
                    tabBarActiveTintColor: '#6C63FF',
                    tabBarInactiveTintColor: '#999',
                    tabBarStyle:{
                        backgroundColor: '#ffffff',
                        borderTopWidth: 1,
                        borderTopColor: 'ececec',
                        paddingBottom: 6,
                        paddingTop: 4,
                        height: 60,
                    },
                    headerStyle:{
                        backgroundColor: "#6C63FF",
                    },
                    headerTintColor: '#fff',
                    headerTitleStyle:{
                        fontWeight: 'bold',
                    }
                }}
            >
            <TabActions.Screen
                name= "Home"
                component={HomeScreen}
                options ={{
                    tabBarIcon:({color, size}) => (
                        <TabIcon label ="" size ={size}/>
                    ),
                }}
            />

            <TabActions.Screen
                name= "Profile"
                component={ProfileScreen}
                options ={{
                    tabBarIcon:({color, size}) => (
                        <TabIcon label ="" size ={size}/>
                    ),
                }}
            />

            <TabActions.Screen
                name= "Settings"
                component={SettingsScreen}
                options ={{
                    tabBarIcon:({color, size}) => (
                        <TabIcon label ="" size ={size}/>
                    ),
                }}
            />

            </TabActions.Navigator>
        </NavigationContainer>
    )
}
