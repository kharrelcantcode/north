import React from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const user = {
    name: "John Doe",
  };

  return (
    <SafeAreaView className="flex-1 bg-[#97A88F]">
      <ScrollView>

        {/* Header */}
        <View className="px-6 pt-6 pb-8">
          <Text className="text-white text-lg">Welcome back 👋</Text>
          <Text className="text-white text-2xl font-bold">
            {user.name}
          </Text>
        </View>

        {/* Content Card */}
        <View className="bg-white rounded-t-[40px] px-6 pt-8 pb-10">

          {/* Stats */}
          <View className="flex-row justify-between mb-6">

            <View className="flex-1 bg-gray-50 p-4 rounded-xl mr-2">
              <Text className="text-[#97A88F] font-bold text-xl">3</Text>
              <Text className="text-gray-500 text-xs">Pending</Text>
            </View>

            <View className="flex-1 bg-gray-50 p-4 rounded-xl mx-1">
              <Text className="text-[#97A88F] font-bold text-xl">10</Text>
              <Text className="text-gray-500 text-xs">Orders</Text>
            </View>

            <View className="flex-1 bg-gray-50 p-4 rounded-xl ml-2">
              <Text className="text-[#97A88F] font-bold text-xl">2</Text>
              <Text className="text-gray-500 text-xs">Alerts</Text>
            </View>

          </View>

          {/* Recent Activity */}
          <Text className="font-bold text-[#4A5D45] mb-3">
            Recent Activity
          </Text>

          <View className="bg-gray-50 p-4 rounded-xl mb-3">
            <Text className="font-semibold text-gray-700">
              Order #1024
            </Text>
            <Text className="text-xs text-gray-500">
              Status: Preparing
            </Text>
          </View>

          <View className="bg-gray-50 p-4 rounded-xl">
            <Text className="font-semibold text-gray-700">
              Order #1023
            </Text>
            <Text className="text-xs text-gray-500">
              Status: Completed
            </Text>
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
