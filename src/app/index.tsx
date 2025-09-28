import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ImageBackground, Pressable, Text, View } from "react-native";
 

export default function WelcomeScreen() {
  return (
    <View className="flex-1">
      {/* Fullscreen Background Image */}
      <ImageBackground
        source={require("../../assets/coffee-bg1.jpg")}
        className="flex-1"
        resizeMode="cover"
      >
        {/* Bottom Sheet */}
        <View className="absolute bottom-0 w-full bg-white rounded-t-3xl px-6 py-12 shadow-lg">
          {/* Welcome Text */}
          {/* <StatusBar style="dark" /> */}
          <Text className="text-3xl font-extrabold text-gray-900 mb-3 text-center">
            Welcome Back
          </Text>
          <Text className="text-base text-gray-600 text-center mb-8 leading-relaxed">
            Pick up where you left off and enjoy a seamless experience designed
            just for you.
          </Text>

          {/* Sign In Button */}
          <Link href="/sign-in" asChild>
            <Pressable className="bg-[#A66A3E] w-full py-4 rounded-xl mb-4 shadow">
              <Text className="text-white text-center text-lg font-semibold">
                Sign In
              </Text>
            </Pressable>
          </Link>

          {/* Create Account Button */}
          <Link href="/sign-up" asChild>
            <Pressable className="border border-[#A66A3E] w-full py-4 rounded-xl">
              <Text className="text-[#A66A3E] text-center text-lg font-semibold">
                Create an Account
              </Text>
            </Pressable>
          </Link>

          {/* Continue as Guest */}
          <Link href="/(tabs)/Home" asChild>
            <Pressable className="w-full py-4 rounded-xl mt-4">
              <Text className="text-gray-500 text-center text-base font-medium">
                Continue as Guest
              </Text>
            </Pressable>
          </Link>
        </View>
      </ImageBackground>
    </View>
  );
}
