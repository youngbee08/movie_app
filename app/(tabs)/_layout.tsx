import images from "@/constants/images";
import AntDesign from "@expo/vector-icons/AntDesign";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import Feather from "@expo/vector-icons/Feather";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Tabs } from "expo-router";
import React from "react";
import { ImageBackground, Text, View } from "react-native";

const TabBarIcon = ({
  focused,
  name,
  icon: Icon,
  iconName,
}: {
  focused: boolean;
  name: string;
  icon: any;
  iconName: any;
}) => {
  return focused ? (
    <ImageBackground
      source={images.highlight}
      className="flex flex-row w-full min-w-[112px] min-h-16 mt-4 justify-center items-center rounded-full overflow-hidden gap-1"
    >
      <Icon name={iconName} size={24} color="#151312" className="size-5" />
      <Text className="text-secondary text-base font-semibold">{name}</Text>
    </ImageBackground>
  ) : (
    <View className="size-full justify-center items-center mt-4 rounded-full">
      <Icon name={iconName} size={24} color="#a8b5db" className="size-5" />
    </View>
  );
};

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          backgroundColor: "#0f0d23",
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 36,
          height: 52,
          position: "absolute",
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "0f0d23",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabBarIcon
                focused={focused}
                name="Home"
                iconName={"home-outline"}
                icon={MaterialCommunityIcons}
              />
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabBarIcon
                focused={focused}
                name="Search"
                iconName={"search"}
                icon={EvilIcons}
              />
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="bookmarks"
        options={{
          title: "Bookmarks",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabBarIcon
                focused={focused}
                name="Bookmarks"
                iconName={"bookmark"}
                icon={Feather}
              />
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabBarIcon
                focused={focused}
                name="Profile"
                iconName={"user"}
                icon={AntDesign}
              />
            </>
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
