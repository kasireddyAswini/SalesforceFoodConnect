import icons from '@/constants/icons';
import { Tabs } from 'expo-router';
import { Image, ImageSourcePropType, Text, View } from 'react-native';

interface Icon {
  focused: boolean,
  icon: ImageSourcePropType,
  title: string
}

const TabIcon = ({ focused, icon, title }: Icon) => (
  <View className='flex-1 text-gray-500 flex flex-col items-center'>
    <Image source={icon} className='mt-3' tintColor={`${focused ? '#2F2F2F' : "#6b7280"}`} resizeMode='contain' style={{ width: 30, height: 30 }} />
    <Text className='font-semibold text-md mt-1 text-white' style={{ fontWeight: 700 }}>{title}</Text>
  </View>
)

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          position: 'absolute',
          minHeight: 60,
          borderTopColor: '#e5e5e5'
        }
      }}>
      <Tabs.Screen
        name='home'
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.home} title='Home' />
          )

        }}
      />
      
    </Tabs>
  )
}

export default TabsLayout