import { Tabs } from "expo-router";
import { View, Text } from "react-native";
import {Ionicons,} from '@expo/vector-icons';

const TabsLayout = () => {
  return (
    <Tabs
    screenOptions={{
        tabBarActiveTintColor: '#ffcc00',
        tabBarInactiveTintColor: '#000000',
        tabBarStyle: {
            backgroundColor: "#408238",
            borderTopWidth: 1,
            borderTopColor: "#000000",
            height: 100,
            paddingBottom: 20,
            paddingTop: 10,
        },
        tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
        },
        headerShown: false,
    }}
    >
        <Tabs.Screen
            name='home'
            options=
            {{
            title: 'Chat',
            tabBarIcon: ({color, size}) => <Ionicons name="chatbox" size={size} color={color} />,
            }}
        />
        <Tabs.Screen
            name='watchlist'
            options=
            {{
            title: 'Watchlist',
            tabBarIcon: ({color, size}) => <Ionicons name="list" size={size} color={color} />,
            }}
        />
        <Tabs.Screen
            name='account'
            options=
            {{
            title: 'Account',
            tabBarIcon: ({color, size}) => <Ionicons name="settings" size={size} color={color} />
            }}
        />
    </Tabs>
    );
};

export default TabsLayout;