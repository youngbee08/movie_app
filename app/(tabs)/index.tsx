import Octicons from "@expo/vector-icons/Octicons";
import { Alert, Pressable, Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex h-screen items-center justify-center">
      <Text className="text-primary text-4xl font-semibold">
        Welcome! <Octicons name="accessibility" />
      </Text>
      <Pressable
        onPress={() =>
          Alert.alert("Hello", "This message shows up after clicking!!")
        }
      >
        <Text>Click me</Text>
      </Pressable>
    </View>
  );
}
