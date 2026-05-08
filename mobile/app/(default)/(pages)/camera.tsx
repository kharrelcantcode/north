import React, { useRef } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function CameraCapture({ onCapture }: any) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="mb-3">Camera permission required</Text>
        <TouchableOpacity
          onPress={requestPermission}
          className="bg-black px-4 py-2 rounded"
        >
          <Text className="text-white">Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    const photo = await cameraRef.current.takePictureAsync({
      quality: 0.7,
    });

    onCapture(photo.uri);
  };

  return (
    <View className="flex-1">
      <CameraView ref={cameraRef} style={{ flex: 1 }} />

      <TouchableOpacity
        onPress={takePicture}
        className="absolute bottom-10 self-center bg-white px-6 py-3 rounded-full"
      >
        <Text>Capture</Text>
      </TouchableOpacity>
    </View>
  );
}
