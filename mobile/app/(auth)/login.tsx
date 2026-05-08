import { useAuth } from "@/contexts/auth-context";
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from "react-native";
import { router } from "expo-router";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [generalError, setGeneralError] = useState<string | null>(null); 
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setGeneralError("Please fill in all fields");
      return;
    }
    
    setLoading(true);
    try {
      await login({ email, password });
      setErrors({});
      setGeneralError(null);
    } catch (err: any) {
      if (err.response?.status === 422) {
        const responseData = err.response.data;

        if (responseData.errors) {
          setErrors(responseData.errors);
          setGeneralError(null);
        } else if (responseData.message) {
          setErrors({});
          setGeneralError(responseData.message);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-[#F6F6F2] items-center justify-center">

      {/* Background Circle (logo vibe) */}
      <View className="absolute -top-32 w-80 h-80 rounded-full bg-[#97A88F]" />

      {/* Header */}
      <View className="items-center mb-10">
        <Text className="text-white text-4xl font-bold tracking-widest">
          NORTH
        </Text>
        <Text className="text-white text-lg italic">
          Cakes and Pastries
        </Text>
      </View>

      {/* Login Card */}
      <View className="w-11/12 bg-white rounded-2xl p-6 shadow-lg">

        <Text className="text-xl font-bold text-center mb-4 text-gray-800">
          Login
        </Text>

        {/* Email */}
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          className="border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 mb-3"
          placeholderTextColor="#999"
        />

        {/* Password */}
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          className="border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 mb-3"
          placeholderTextColor="#999"
        />

        {/* Forgot */}
        <TouchableOpacity className="mb-4">
          <Text className="text-right text-[#97A88F] text-xs">
            Forgot Password?
          </Text>
        </TouchableOpacity>

        {/* Button */}
        <TouchableOpacity
          onPress={handleLogin}
          className="bg-[#97A88F] py-3 rounded-xl items-center"
        >
          <Text className="text-white font-bold text-base">
            Login
          </Text>
        </TouchableOpacity>

        {/* Sign up */}
        <View className="flex-row justify-center mt-4">
          <Text className="text-gray-600">
            Don't have an account?{" "}
          </Text>
          <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
            <Text className="text-[#97A88F] font-bold">
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}