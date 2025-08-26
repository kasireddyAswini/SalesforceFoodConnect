import Alphonso from "@/assets/images/mangoes/Alphonso.png"
import Banganapalli from "@/assets/images/mangoes/Banganapalli.png"
import Dasheri from "@/assets/images/mangoes/Dasheri.png"
import icons from '@/constants/icons'
import images from '@/constants/images'
import React from 'react'
import { Image, ScrollView, Text, TextInput, View } from 'react-native'

const HomeHeader = () => {
  return (
    <View className='bg-white w-full h-20 flex items-center justify-center absolute top-0 p-5'>
      <View className='w-full flex flex-row items-center justify-between'>
        <Text className="text-2xl text-[#4AB7B6]  font-bold">Miracle<span className="text-[#FDAA5D]">Mango</span></Text>
        <View>
          <View className='bg-[#E8EFF3] p-2 rounded-full'>
            <Image source={icons.notificationBell} style={{ width: 25, height: 25 }} />
          </View>
        </View>
      </View>
    </View>
  )
}

const mangoeTypes = [
  { id: 1, name: 'Banganapalli', image: Banganapalli },
  { id: 2, name: 'Alphonso', image: Alphonso },
  { id: 3, name: 'Dasheri', image: Dasheri }
]

const Home = () => {

  return (
    <ScrollView className="">
      <View className='bg-white mb-14'>
        <HomeHeader />
        <View className='mt-24 px-5'>
          <View className='flex flex-row items-center justify-between'>
            <View className='flex flex-row items-center justify-center gap-5'>
              <View className='bg-[#6ECB9E] p-2 rounded-full '>
                <Image source={icons.location} style={{ width: 30, height: 30 }} />
              </View>
              <View className=''>
                <Text className=''>Bengaluru</Text>
                <Text className='mt-2'>BTM Layout, 500628</Text>
              </View>
            </View>
            <View>
              <Image source={icons.arrow_forward} style={{ width: 25, height: 25 }} />
            </View>
          </View>

          <View className='mt-7 flex items-center justify-center px-8 w-full'>
            <View className='bg-[#EFF1F3] px-5 py-4 rounded-lg w-full flex flex-row items-center justify-between gap-5'>
              <Image source={icons.search} style={{ width: 23, height: 23 }} />
              <TextInput
                placeholder='Search Anything...'
                className='placeholder:text-[#7D8FAB] w-full outline-none'
              />
              <Image source={icons.mic} style={{ width: 28, height: 28 }} />
            </View>
          </View>

        </View>
        <View className='mt-10 relative'>
          <View className='absolute -top-8 -right-5'>
            <Image source={images.hero_eclipse} className='' style={{ width: 200, height: 150 }} resizeMode='contain' />
          </View>
          <View className='flex flex-row items-center justify-between'>
            <View className='w-5 h-40 bg-[#6ECB9E] rounded-r-xl'></View>
            <View className='flex flex-row items-center justify-center gap-2 bg-white rounded-2xl'>
              <View className='space-y-1'>
                <Text>Happy Weekend</Text>
                <Text className='text-2xl font-bold'>25% OFF</Text>
                <Text className='text-gray-500'>*for All Menus</Text>
              </View>
              <Image source={images.hero_mango} className='' style={{ width: 200, height: 150 }} resizeMode='contain' />
            </View>
            <View className='w-5 h-40 bg-[#6ECB9E] rounded-l-xl'></View>
          </View>
          <View className='absolute -bottom-[100px] left-7'>
            <Image source={images.hero_eclipse} className='' style={{ width: 150, height: 150 }} resizeMode='contain' />
          </View>
        </View>

        <View className='px-10 mt-12'>
          <View className=''>
            <Text className='text-xl font-semibold text-[#303733]'>Categories</Text>
            <View className="mt-8">
              <ScrollView horizontal className="flex flex-row items-center justify-start gap-10">
                {mangoeTypes && mangoeTypes.map((mango) => (
                  <View key={mango.id}>
                    <Image source={mango.image} resizeMode="contain" style={{ width: 100, height: 100 }} />
                    <Text className="mt-2 text-center">{mango.name}</Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          </View>

          <View className="mt-10">
            <Text className="text-xl font-semibold text-[#303733]">Previous Order</Text>
            <View className="mt-5">
              <View className="bg-white rounded-2xl shadow-xs border border-neutral-200 relative">
                <View className="bg-[#EA7173] rounded-b-xl p-2 w-3/5 flex items-center justify-center absolute right-0">
                  <Text className="text-white font-medium text-xs">Order Again & Get Flat 10% OFF</Text>
                </View>
                <View className="flex flex-row items-start justify-between w-full">
                  <View className="mt-3 px-5">
                    <Text className="text-[#14AB87] font-medium">Delivery</Text>
                    <Text className="mt-1">On Wed, 27 Jul 2025</Text>
                  </View>

                </View>

                <View className="p-5">
                  <View className="bg-[#F7F7F7] px-5 py-3 rounded-xl flex flex-row items-center justify-start gap-6">
                    {mangoeTypes && mangoeTypes.map((mango) => (
                      <View key={mango.id}>
                        <Image source={mango.image} resizeMode="contain" style={{ width: 50, height: 50 }} />
                      </View>
                    ))}
                    <View>
                      <Text className="text-center font-medium">+5</Text>
                      <Text className="text-center">More</Text>
                    </View>
                  </View>

                  <View className="mt-5">
                    <Text>Order ID : #28292999</Text>
                    <View className="flex flex-row items-center justify-between">
                      <Text className="text-lg font-semibold">Final Total: ₹ 12300.9</Text>
                      <View>
                        <button className="bg-[#6ECB9E] text-white font-medium px-4 py-2 rounded-lg">
                          Order Again
                        </button>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}


export default Home