import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
  ScrollView
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

export default function Index() {
  return (
    <ScrollView>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8F7F2"
      />

      <LinearGradient
        colors={["#F8F7F2", "#F3F5EE", "#EDF1E5"]}
        style={{ flex: 1 }}
      >
        <SafeAreaView className="flex-1">
          <View className="flex-1 justify-center items-center px-8">
            {/* Logo */}
            <Image 
            source={require("../assets/images/logo.jpg")} 
            resizeMode="contain" 
            style={{
              width: width * 0.45,
              height: width * 0.45, 
              marginBottom: 10, 
              }} 
              />

            {/* Brand */}
            <Text className="text-5xl font-extrabold tracking-[8px] text-[#7A8B68] mt-2">
              NORTH
            </Text>

            <Text className="text-2xl italic text-[#95A387] mt-1">
              Cakes and Pastries
            </Text>

            {/* Description */}
            <Text className="text-center text-base leading-7 text-[#7B866D] mt-8 px-4">
              Freshly baked cakes, handcrafted pastries, and coffee
              made specially for you.
            </Text>

            {/* Buttons */}
            <View className="w-full mt-16 space-y-4">
              <TouchableOpacity
                activeOpacity={0.9}
                className="bg-[#8C9B7A] py-4 rounded-2xl shadow-lg"
                onPress={() => router.push("/(auth)/register")}
              >
                <Text className="text-white text-center text-lg font-bold">
                  Create an Account
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.9}
                className="border-2 border-[#8C9B7A] py-4 rounded-2xl mt-4"
                onPress={() => router.push("/(auth)/login")}
              >
                <Text className="text-[#8C9B7A] text-center text-lg font-bold">
                  Sign In
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </ScrollView>
  );
}