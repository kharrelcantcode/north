import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "expo-router";
import axios from "../api/axios";

export default function Register() {
  const { register } = useAuth();
  const router = useRouter();

  const [id_image, setIdImage] = useState<any>(null);
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [birth_date, setBirthdate] = useState("");
  const [address, setAddress] = useState("");
  const [verification_type, setVerificationType] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password_confirmation, setConfirmPassword] = useState("");
  const [id_number, setIdNumber] = useState("");
  const [generalError, setGeneralError] = useState<string | any>(null);
  const [image, setImage] = useState<any>(null);
  const [errors, setErrors] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Camera/Image picker function
  const captureImage = async () => {
    // Request permission
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission needed",
        "Camera permission is required to take a photo",
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      const imageAsset = result.assets[0];
      setIdImage({
        uri: imageAsset.uri,
        name: `id_${Date.now()}.jpg`,
        type: "image/jpeg",
      });
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission needed",
        "Gallery permission is required to select an image",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      const imageAsset = result.assets[0];
      setIdImage({
        uri: imageAsset.uri,
        name: `id_${Date.now()}.jpg`,
        type: "image/jpeg",
      });
    }
  };

  const handleRegister = async () => {
    if (
      !first_name ||
      !last_name ||
      !phone ||
      !address ||
      !birth_date ||
      !email ||
      !password ||
      !password_confirmation
    ) {
      setGeneralError("Please fill in all fields");
      return;
    }

    try {
      await register({
        first_name,
        last_name,
        phone,
        address,
        birth_date,
        verification_type,
        email,
        password,
        password_confirmation,
        image: image?.file,
        id_number,
      });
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
    }
  };

  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      className="flex-1 bg-[#97A88F]"
    >
      <StatusBar barStyle="light-content" />

      {/* Background Decorative Blobs */}
      <View className="absolute top-[-50] left-[-50] w-64 h-64 rounded-full bg-[#A8B8A0] opacity-40" />
      <View className="absolute top-[100] right-[-30] w-40 h-40 rounded-full bg-[#86977E] opacity-30" />
      <View className="absolute top-[250] left-[20] w-20 h-20 rounded-full bg-white opacity-20" />

      <SafeAreaView className="flex-1">
        {/* Header with Back Button */}
        <View className="px-6 py-4 flex-row items-center">
          <TouchableOpacity
            onPress={() => router.back()}
            className="bg-black/20 p-2 rounded-full"
          >
            <Ionicons name="chevron-back" size={24} color="white" />
          </TouchableOpacity>
          <Text className="ml-4 text-white font-medium text-lg">Back</Text>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Main Card Container */}
          <View className="bg-white rounded-t-[40px] px-8 pt-10 pb-12 shadow-xl">
            <Text className="text-3xl font-bold text-[#4A5D45] text-center mb-2">
              Get Started
            </Text>
            <Text className="text-gray-400 text-center mb-8">
              Create your account to continue
            </Text>

            {/* Form Fields */}
            <View className="space-y-4">
              {/* First Name */}
              <View>
                <Text className="text-xs font-bold text-[#97A88F] uppercase mb-1 ml-1">
                  First Name <Text className="text-red-500">*</Text>
                </Text>
                <TextInput
                  placeholder="First Name"
                  onChangeText={setFirstName}
                  value={first_name}
                  className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-gray-700"
                />
              </View>

              {/* Last Name */}
              <View>
                <Text className="text-xs font-bold text-[#97A88F] uppercase mb-1 ml-1">
                  Last Name <Text className="text-red-500">*</Text>
                </Text>
                <TextInput
                  placeholder="Last Name"
                  onChangeText={setLastName}
                  value={last_name}
                  className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-gray-700"
                />
              </View>

              {/* Email */}
              <View>
                <Text className="text-xs font-bold text-[#97A88F] uppercase mb-1 ml-1">
                  Email Address <Text className="text-red-500">*</Text>
                </Text>
                <TextInput
                  placeholder="Enter your email"
                  onChangeText={setEmail}
                  value={email}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-gray-700"
                />
              </View>

              {/* Password */}
              <View>
                <Text className="text-xs font-bold text-[#97A88F] uppercase mb-1 ml-1">
                  Password <Text className="text-red-500">*</Text>
                </Text>
                <TextInput
                  placeholder="Create a password"
                  secureTextEntry
                  onChangeText={setPassword}
                  value={password}
                  className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-gray-700"
                />
              </View>

              {/* Confirm Password */}
              <View>
                <Text className="text-xs font-bold text-[#97A88F] uppercase mb-1 ml-1">
                  Confirm Password <Text className="text-red-500">*</Text>
                </Text>
                <TextInput
                  placeholder="Repeat your password"
                  secureTextEntry
                  onChangeText={setConfirmPassword}
                  value={password_confirmation}
                  className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-gray-700"
                />
              </View>

              {/* Phone and Birth Date */}
              <View className="flex-row space-x-2">
                <View className="flex-1">
                  <Text className="text-xs font-bold text-[#97A88F] uppercase mb-1 ml-1">
                    Phone <Text className="text-red-500">*</Text>
                  </Text>
                  <TextInput
                    placeholder="Phone number"
                    onChangeText={setPhone}
                    value={phone}
                    keyboardType="phone-pad"
                    className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-gray-700"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-xs font-bold text-[#97A88F] uppercase mb-1 ml-1">
                    Birth Date <Text className="text-red-500">*</Text>
                  </Text>
                  <TextInput
                    placeholder="YYYY-MM-DD"
                    onChangeText={setBirthdate}
                    value={birth_date}
                    className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-gray-700"
                  />
                </View>
              </View>

              {/* Address */}
              <View>
                <Text className="text-xs font-bold text-[#97A88F] uppercase mb-1 ml-1">
                  Address <Text className="text-red-500">*</Text>
                </Text>
                <TextInput
                  placeholder="Your home address"
                  onChangeText={setAddress}
                  value={address}
                  multiline
                  numberOfLines={2}
                  className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-gray-700"
                />
              </View>

              <View>
                <Text className="text-xs font-bold text-[#97A88F] uppercase mb-1 ml-1">
                  ID Number <Text className="text-red-500">*</Text>
                </Text>
                <TextInput
                  placeholder="Your ID number"
                  onChangeText={setIdNumber}
                  value={id_number}
                  className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-gray-700"
                />
              </View>

              <View>
                <Text className="text-xs font-bold text-[#97A88F] uppercase mb-2 ml-1">
                  Verification Type <Text className="text-red-500">*</Text>
                </Text>

                <View className="flex-row space-x-3">
                  {/* REGULAR */}
                  <TouchableOpacity
                    onPress={() => {
                      setVerificationType(null);
                      setIdImage(null);
                    }}
                    className={`flex-1 flex-row items-center justify-center py-3 rounded-xl border ${
                      verification_type === null
                        ? "bg-[#97A88F] border-[#97A88F]"
                        : "bg-gray-50 border-gray-100"
                    }`}
                  >
                    <MaterialCommunityIcons
                      name="account"
                      size={20}
                      color={verification_type === null ? "white" : "#97A88F"}
                    />
                    <Text
                      className={`ml-2 font-semibold ${
                        verification_type === null
                          ? "text-white"
                          : "text-gray-500"
                      }`}
                    >
                      Regular
                    </Text>
                  </TouchableOpacity>

                  {/* SENIOR */}
                  <TouchableOpacity
                    onPress={() => setVerificationType("senior_citizen")}
                    className={`flex-1 flex-row items-center justify-center py-3 rounded-xl border ${
                      verification_type === "senior_citizen"
                        ? "bg-[#97A88F] border-[#97A88F]"
                        : "bg-gray-50 border-gray-100"
                    }`}
                  >
                    <MaterialCommunityIcons
                      name="account-star"
                      size={20}
                      color={
                        verification_type === "senior_citizen"
                          ? "white"
                          : "#97A88F"
                      }
                    />
                    <Text
                      className={`ml-2 font-semibold ${
                        verification_type === "senior_citizen"
                          ? "text-white"
                          : "text-gray-500"
                      }`}
                    >
                      Senior
                    </Text>
                  </TouchableOpacity>

                  {/* PWD */}
                  <TouchableOpacity
                    onPress={() => setVerificationType("pwd")}
                    className={`flex-1 flex-row items-center justify-center py-3 rounded-xl border ${
                      verification_type === "pwd"
                        ? "bg-[#97A88F] border-[#97A88F]"
                        : "bg-gray-50 border-gray-100"
                    }`}
                  >
                    <MaterialCommunityIcons
                      name="wheelchair-accessibility"
                      size={20}
                      color={verification_type === "pwd" ? "white" : "#97A88F"}
                    />
                    <Text
                      className={`ml-2 font-semibold ${
                        verification_type === "pwd"
                          ? "text-white"
                          : "text-gray-500"
                      }`}
                    >
                      PWD
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Capture ID Section */}
              {!id_image ? (
                <View>
                  <TouchableOpacity
                    onPress={() =>
                      Alert.alert(
                        "Select Option",
                        "Choose how to provide your ID",
                        [
                          { text: "Take Photo", onPress: captureImage },
                          { text: "Choose from Gallery", onPress: pickImage },
                          { text: "Cancel", style: "cancel" },
                        ],
                      )
                    }
                    className="flex-row items-center justify-center bg-[#F0F4EF] py-4 rounded-xl border border-dashed border-[#97A88F] mt-2"
                  >
                    <Ionicons name="camera" size={20} color="#97A88F" />
                    <Text className="ml-2 text-[#97A88F] font-semibold">
                      {verification_type === "Regular"
                        ? "Capture ID (Optional)"
                        : `Upload ${verification_type} ID Document`}
                    </Text>
                  </TouchableOpacity>
                  {verification_type !== "Regular" && (
                    <Text className="text-gray-400 text-xs mt-2 text-center">
                      * ID document is required for {verification_type}{" "}
                      verification
                    </Text>
                  )}
                </View>
              ) : (
                <View className="mt-3">
                  <Image
                    source={{ uri: id_image.uri }}
                    className="w-full h-40 rounded-xl"
                    resizeMode="cover"
                  />

                  <View className="flex-row justify-between mt-2">
                    <TouchableOpacity
                      onPress={() =>
                        Alert.alert(
                          "Select Option",
                          "Choose how to provide your ID",
                          [
                            { text: "Take Photo", onPress: captureImage },
                            { text: "Choose from Gallery", onPress: pickImage },
                            { text: "Cancel", style: "cancel" },
                          ],
                        )
                      }
                      className="bg-gray-200 px-4 py-2 rounded-lg flex-row items-center"
                    >
                      <Ionicons name="refresh" size={16} color="#374151" />
                      <Text className="text-gray-700 font-semibold ml-1">
                        Retake
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => setIdImage(null)}
                      className="bg-red-500 px-4 py-2 rounded-lg flex-row items-center"
                    >
                      <Ionicons name="trash-outline" size={16} color="white" />
                      <Text className="text-white font-semibold ml-1">
                        Remove
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>

            {/* Terms Checkbox */}
            <TouchableOpacity
              onPress={() => {}}
              className="flex-row items-center mt-6 px-1"
            >
              <View className="w-5 h-5 rounded border border-[#97A88F] items-center justify-center bg-[#97A88F]">
                <Ionicons name="checkmark" size={14} color="white" />
              </View>
              <Text className="ml-3 text-gray-500 text-sm">
                I agree to the processing of{" "}
                <Text className="text-[#97A88F] font-bold">Personal data</Text>
              </Text>
            </TouchableOpacity>

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleRegister}
              disabled={loading}
              className={`bg-[#97A88F] py-4 rounded-2xl items-center mt-8 shadow-lg shadow-[#97A88F]/40 ${loading ? "opacity-70" : ""}`}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-bold text-lg">Sign up</Text>
              )}
            </TouchableOpacity>

            {/* Footer Link */}
            <View className="flex-row justify-center mt-8">
              <Text className="text-gray-400">Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push("/login")}>
                <Text className="text-[#97A88F] font-bold">Sign in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ScrollView>
  );
}
