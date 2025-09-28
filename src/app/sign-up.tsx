 import { Link } from "expo-router";
import { View, Text, TextInput, Pressable, ScrollView,TouchableWithoutFeedback, Keyboard } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function SignUpScreen() {
  return (
    <KeyboardAwareScrollView 
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1 justify-center px-5">
          <Text className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Create an Account
      </Text>

      {/* Full Name */}
      <TextInput
        placeholder="Full Name"
        className="border border-gray-300 rounded-xl px-4 py-3 mb-4 text-base"
      />

      {/* Email */}
      <TextInput
        placeholder="Email Address"
        keyboardType="email-address"
        autoCapitalize="none"
        className="border border-gray-300 rounded-xl px-4 py-3 mb-4 text-base"
      />

      {/* Phone Number */}
      <TextInput
        placeholder="Number"
        keyboardType="phone-pad"
        className="border border-gray-300 rounded-xl px-4 py-3 mb-4 text-base"
      />

      {/* Password */}
      <TextInput
        placeholder="Password"
        secureTextEntry
        className="border border-gray-300 rounded-xl px-4 py-3 mb-6 text-base"
      />

      {/* Create Account Button */}
      <Pressable className="bg-amber-700 py-4 rounded-2xl mb-4">
        <Text className="text-white text-center text-lg font-semibold">
          Create Account
        </Text>
      </Pressable>

      {/* Or Continue With */}
      <Text className="text-gray-500 text-center mb-4">Or continue with</Text>
      <View className="flex-row justify-center space-x-4 mb-6">
        <Pressable className="border border-gray-300 rounded-xl p-3">
          <Text>🌐</Text>
        </Pressable>
        <Pressable className="border border-gray-300 rounded-xl p-3">
          <Text></Text>
        </Pressable>
      </View>

      {/* Already Have Account */}
      <Text className="text-center text-gray-600">
        Already have an account?{" "}
        <Link href="/sign-in">
          <Text className="text-amber-700 font-semibold">Sign In</Text>
        </Link>
      </Text>
    </View>
      </TouchableWithoutFeedback>
    </KeyboardAwareScrollView>  
  );
}
