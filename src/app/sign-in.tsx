import { Link } from "expo-router";
import {
  Keyboard,
  TextInput,
  Text,
  View,
  Pressable,
  TouchableWithoutFeedback,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function SignInScreen() {
  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
    >
      {/* ✅ SINGLE PARENT WRAPPER */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1 justify-center px-5">
          {/* Title */}
          <Text className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Sign In
          </Text>

          {/* Email */}
          <TextInput
            placeholder="Email Address"
            keyboardType="email-address"
            autoCapitalize="none"
            className="border border-gray-300 rounded-xl px-4 py-3 mb-4 text-base"
          />

          {/* Password */}
          <TextInput
            placeholder="Password"
            secureTextEntry
            className="border border-gray-300 rounded-xl px-4 py-3 mb-2 text-base"
          />

          {/* Remember / Forgot */}
          <View className="flex-row justify-between mb-6">
            <Text className="text-gray-500">Remember Me</Text>
            <Text className="text-amber-700 font-medium">
              Forgot Password?
            </Text>
          </View>

          {/* Sign In Button */}
          <Pressable className="bg-amber-700 py-4 rounded-2xl mb-4">
            <Text className="text-white text-center text-lg font-semibold">
              Sign In
            </Text>
          </Pressable>

          {/* Or Continue With */}
          <Text className="text-gray-500 text-center mb-4">
            Or continue with
          </Text>
          <View className="flex-row justify-center space-x-4 mb-6">
            <Pressable className="border border-gray-300 rounded-xl p-3">
              <Text>G</Text>
            </Pressable>
            <Pressable className="border border-gray-300 rounded-xl p-3">
              <Text>f</Text>
            </Pressable>
            <Pressable className="border border-gray-300 rounded-xl p-3">
              <Text></Text>
            </Pressable>
          </View>

          {/* Create Account Link */}
          <Text className="text-center text-gray-600">
            Don’t have an account?{" "}
            <Link href="/sign-up">
              <Text className="text-amber-700 font-semibold">
                Create Account
              </Text>
            </Link>
          </Text>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAwareScrollView>
  );
}
