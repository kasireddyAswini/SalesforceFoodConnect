import images from '@/constants/images'
import { useRouter } from 'expo-router'
import React, { FormEvent, useState } from 'react'
import { Image, Text, TextInput, View } from 'react-native'
import './globals.css'

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const onInputChange = (text:string, field:string) => {
        if(field === 'email'){
            if(!/^[a-zA-Z0-9.@]*$/.test(text)) return
            setEmail(text);
        }
        if(field === 'password'){
            // if(!/^[a-zA-Z0-9.@]*$/.test(text)) return
            setPassword(text);
        }
    }

    const handleLogin = (e:FormEvent) => {
        e.preventDefault();
        try {
            router.push('/home');   
        } catch (error) {
            console.log(error);
        }
    }
  return (
    <View className='bg-white h-screen overflow-hidden'>
      <View className='absolute -right-2/3 -top-[35%]'>
        <View className='bg-[#F8F9FF] h-[600px] w-[600px] rounded-full'>

        </View>
      </View>
      <View className='p-5'>
        <Text className="text-2xl text-[#FDAA5D] font-bold">Miracle<span className="text-[#4AB7B6]">Mango</span></Text>
      </View>

      <View className='mt-20 px-5'>
        <View className='px-10'>
            <View className='grid grid-flow-row grid-cols-2 items-center justify-center w-full'>
            <View className='bg-[#F1F4FF] w-full py-4 rounded-2xl drop-shadow-sm flex items-center justify-center'>
                <Text className='text-xl font-medium'>Login</Text>
            </View>
            <View className=' py-4 rounded-2xl drop-shadow w-full flex items-center justify-center'>
                <Text className='text-xl font-medium'>Register</Text>
            </View>
        </View>
        </View>

        <View className='mt-20'>
            <form onSubmit={(e) => handleLogin(e)} className='px-10 space-y-5'>
                <TextInput
                value={email}
                onChangeText={(text) => onInputChange(text, 'email')}
                className='bg-[#F1F4FF] w-full px-7 py-4 rounded-lg outline-none focus:outline-[#6ECB9E] text-lg placeholder:text-[#626262]'
                placeholder='Email'
                />
                <TextInput
                value={password}
                onChangeText={(text) => onInputChange(text, 'password')}
                className='bg-[#F1F4FF] w-full px-7 py-4 rounded-lg outline-none focus:outline-[#6ECB9E] text-lg placeholder:text-[#626262]'
                placeholder='Password'
                />
                <View className='flex flex-row items-center justify-end'>
                    <Text className='text-[#1F41BB] font-medium text-[15px]'>Forgot your password?</Text>
                </View>
                <button type='submit' className='w-full py-3 text-white bg-[#6ECB9E] rounded-lg font-medium text-xl'>Sign in</button>
            </form>

            <View className='mt-10'>
                <button>
                    <Text className='text-center text-lg'>Create new account</Text>
                </button>
            </View>

            <View className='mt-10'>
                <Text className='text-center text-[16px] text-[#1F41BB] font-semibold'>or continue with</Text>

                <View className='mt-10 flex items-center justify-center flex-row gap-14'>
                    <Image source={images.google_login} style={{ width: 45, height: 45 }} />
                    <Image source={images.facebook_login} style={{ width: 45, height: 45 }} />
                    <Image source={images.apple_login}  style={{ width: 40, height: 50, marginBottom: 5 }} />
                </View>
            </View>
        </View>
      </View>
    </View>
  )
}

export default Login