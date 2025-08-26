import images from "@/constants/images";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  useEffect(() => {
    setTimeout(() => {
      router.push('/sign-in');
    },10000)
  },[]);

  return (
    <View className="bg-white h-screen">
      <View className="relative">
        <Image source={images.circle} className="w-full h-20" style={{ width: '100%', height: 165 }} />
        <View className="absolute bottom-1/3 flex items-center justify-center w-full">
          <Text className="text-[40px]  text-[#4AB7B6] font-bold">Miracle<span className="text-[#FDAA5D]">Mango</span></Text>
        </View>
      </View>

      <View className="relative top-[13%] w-full">
        <Image source={images.splash} style={{ width: '100%', height: 350, objectFit: 'cover' }} className="object-cover" />
      </View>
        <Image source={images.spiral} style={{ width: '100%', height: 520, objectFit: 'contain' }} className="relative bottom-[33%] z-100" />

      <View className="absolute bottom-[10%] w-full">
        <View className="flex items-center justify-center w-full">
          <Text className="text-xl text-center">Buy, sell and enjoy mangoes all in one <br />place</Text>
        </View>
      </View>
    </View>
  );
}
