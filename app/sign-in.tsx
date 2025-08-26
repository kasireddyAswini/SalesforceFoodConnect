import images from '@/constants/images'
import { Link, useRouter } from 'expo-router'
import React, { FormEvent, useRef, useState } from 'react'
import { Image, Text, TextInput, View } from 'react-native'
import './globals.css'
import icons from '@/constants/icons'

const Login = () => {
    const [activeTab, setActiveTab] = useState('login');
    const [loginData, setLoginData] = useState('');
    const [role, setRole] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState(['', '', '', '']);
    const [loginWithPassword, setLoginWithPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const otpInputs: any = useRef([]);
    const router = useRouter();

    const onInputChange = (text: string, field: string) => {
        if (field === 'user') {
            setLoginData(text);
        }
        if (field === 'email') {
            if (!/^[a-zA-Z0-9.@]*$/.test(text)) return
            setEmail(text);
        }
        if (field === 'password') {
            setPassword(text);
        }
    }

    const onOtpChange = (text: string, index: number) => {
        if (!/^[0-9]*$/.test(text)) return;
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);

        if (text && index < otpInputs.current.length - 1) {
            otpInputs.current[index + 1]?.focus();
        }

    }

    const handleBackspace = (text: string, index: number) => {

        if (text === '' && otpInputs.current.length != 0) {
            otpInputs.current[index - 1]?.focus();
        }
    }

    const handleLogin = (e: FormEvent) => {
        e.preventDefault();
        try {
            if (/^[0-9]*$/.test(loginData) && loginData.length === 10) {
                setOtpSent(true);
                return;
            }
            if (/^[a-zA-Z0-9.@]*$/.test(loginData)) {
                setLoginWithPassword(true);
                setEmail(loginData);
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleVerifyOtp = () => {
        router.push('/home');
    }
    return (
        <View className='bg-white h-screen overflow-hidden'>
            {otpSent ? (
                <View className='p-5'>
                    <View className='flex flex-row items-center justify-center relative'>
                        <View className='flex items-center justify-center'>
                            <Text className='text-3xl font-bold text-[#151515]'>Verify</Text>
                        </View>
                        <View className='absolute left-0'>
                            <button onClick={() => setOtpSent(false)}>
                                <Image source={icons.arrow_back} style={{ width: 25, height: 25 }} />
                            </button>
                        </View>
                    </View>

                    <View className='mt-20 space-y-10'>
                        <View className='flex items-center justify-center'>
                            <Image source={images.verifyOtp} resizeMode='contain' style={{ width: 250, height: 250 }} />
                        </View>
                        <View className='flex items-center justify-center space-y-3'>
                            <Text className='text-[#2A2A2A] text-2xl font-bold'>Enter OTP</Text>
                            <Text className='text-[#696969]'>An 4 digit OTP has been sent to</Text>
                            <Text className='text-[#2A2A2A] text-xl font-semibold'>{loginData}</Text>
                        </View>

                        <View className='flex flex-row items-center justify-center gap-7 px-5'>
                            {otp.map((num, index) => (
                                <View key={index} className='bg-[#FDFDFD] w-14 h-14 rounded-lg border border-[#D1D1D1] shadow flex items-center justify-center p-2'>
                                    <TextInput
                                        value={num}
                                        onChangeText={(text) => onOtpChange(text, index)}
                                        maxLength={1}
                                        keyboardType='numeric'
                                        ref={(ref) => (otpInputs.current[index] = ref)}
                                        onKeyPress={({ nativeEvent }) => {
                                            if (nativeEvent.key === 'Backspace') {
                                                handleBackspace(num, index);
                                            }
                                        }}
                                        className='w-1/2 outline-none text-lg flex items-center justify-center font-medium'
                                    />
                                </View>
                            ))}
                        </View>

                        <View className='px-10 space-y-5'>
                            <button onClick={handleVerifyOtp} className='text-white font-medium bg-[#6ECB9E] w-full rounded-xl py-4'>Verify</button>
                            <View className='flex flex-row items-center justify-center'>
                                <Text className='text-[#696969] font-semibold text-lg'>Resend OTP</Text>
                                <Text className='text-[#9D9D9D] font-medium text-lg'> (00:12)</Text>
                            </View>
                        </View>
                    </View>
                </View>
            ) : (
                <View>
                    <View className='absolute -right-2/3 -top-[35%]'>
                        <View className='bg-[#F8F9FF] h-[600px] w-[600px] rounded-full'>

                        </View>
                    </View>
                    <View className='p-5'>
                        <Text className="text-2xl text-[#4AB7B6] font-bold">Miracle<span className="text-[#FDAA5D]">Mango</span></Text>
                    </View>

                    <View className='mt-20 px-5'>
                        <View className='px-10'>
                            <View className='grid grid-flow-row grid-cols-2 items-center justify-center w-full'>
                                <button onClick={() => setActiveTab('login')} className={` w-full py-4 rounded-2xl ${activeTab === 'login' ? 'bg-[#F1F4FF] shadow-xl shadow-[#CBD6FF]' : ''} flex items-center justify-center`}>
                                    <Text className='text-xl font-medium'>Login</Text>
                                </button>
                                <button onClick={() => setActiveTab('register')} className={` w-full py-4 rounded-2xl ${activeTab === 'register' ? 'bg-[#F1F4FF] shadow-xl shadow-[#CBD6FF]' : ''} flex items-center justify-center`}>
                                    <Text className='text-xl font-medium'>Sign Up</Text>
                                </button>
                            </View>
                        </View>

                        {activeTab === 'login' ? (
                            <View className='mt-20'>
                                {!loginWithPassword ? (
                                    <form onSubmit={(e) => handleLogin(e)} className='px-10 space-y-5'>
                                        <select 
                                        onChange={(e) => setRole(e.target.value)} 
                                        value={role}
                                        className='bg-[#F1F4FF] w-full px-7 py-4 rounded-lg outline-none focus:outline-[#6ECB9E] placeholder:text-[#626262]'>
                                            <option value="">Select</option>
                                            <option value="Customer">Customer</option>
                                            <option value="Distributor">Distributor</option>
                                        </select>
                                        <TextInput
                                            value={loginData}
                                            onChangeText={(text) => onInputChange(text, 'user')}
                                            className='bg-[#F1F4FF] w-full px-7 py-4 rounded-lg outline-none focus:outline-[#6ECB9E] text-lg placeholder:text-[#626262]'
                                            placeholder='Email/Phone no'
                                        />
                                        <View className='flex flex-row items-center justify-end'>
                                            <Text className='text-[#1F41BB] font-medium text-[15px]'>Forgot your password?</Text>
                                        </View>
                                        <button type='submit' className='w-full py-3 text-white bg-[#6ECB9E] rounded-lg font-medium text-xl'>Next</button>
                                    </form>
                                ) : (
                                    <form onSubmit={(e) => handleLogin(e)} className='px-10 space-y-5'>
                                        <TextInput
                                            value={email}
                                            onChangeText={(text) => onInputChange(text, 'email')}
                                            className='bg-[#F1F4FF] w-full px-7 py-4 rounded-lg outline-none focus:outline-[#6ECB9E] text-lg placeholder:text-[#626262]'
                                            placeholder='Email'
                                        />
                                        <TextInput
                                            value={password}
                                            secureTextEntry={true}
                                            onChangeText={(text) => onInputChange(text, 'password')}
                                            className='bg-[#F1F4FF] w-full px-7 py-4 rounded-lg outline-none focus:outline-[#6ECB9E] text-lg placeholder:text-[#626262]'
                                            placeholder='Password'
                                        />
                                        <View className='flex flex-row items-center justify-end'>
                                            <Text className='text-[#1F41BB] font-medium text-[15px]'>Forgot your password?</Text>
                                        </View>
                                        <button type='submit' className='w-full py-3 text-white bg-[#6ECB9E] rounded-lg font-medium text-xl'>Login</button>
                                    </form>
                                )}

                                <View className='mt-10'>
                                    <Text className='text-center text-lg'>Don't have an account? <span className='text-lg font-semibold'>Sign in</span></Text>
                                </View>

                                <View className='mt-5 px-10'>
                                    <Text className='text-center text-[18px] text-[#696969] font-semibold'>or</Text>
                                    <View className='mt-5 flex items-center justify-center gap-5'>
                                        <button className='flex flex-row items-center justify-center gap-5 border w-full py-4 rounded-2xl border-[#D1D1D1]'>
                                            <Image source={images.google_login} resizeMode='contain' style={{ width: 30, height: 30 }} />
                                            <Text className='text-lg font-normal'>Continue with Google</Text>
                                        </button>
                                        <button className='flex flex-row items-center justify-center gap-5 border w-full py-4 rounded-2xl border-[#D1D1D1]'>
                                            <Image source={images.apple_login} resizeMode='contain' style={{ width: 30, height: 30 }} />
                                            <Text className='text-lg font-normal'>Continue with Apple</Text>
                                        </button>
                                    </View>
                                </View>
                            </View>
                        ) : (
                            <View className='mt-20'>
                                <View className='flex flex-row items-center justify-center gap-10'>
                                    <Link href={'/signup/distributor-signup'}>
                                        <View className='flex items-center justify-center'>
                                            <View className='bg-[#6ECB9E] p-10 rounded-full'>
                                                <Image source={icons.distributor} resizeMode='contain' style={{ width: 50, height: 50 }} />
                                            </View>
                                            <Text className='mt-5 text-lg font-semibold'>Distributor</Text>
                                        </View></Link>

                                    <Link href={'/signup/customer-signup'}>
                                        <View className='flex items-center justify-center'>
                                            <View className='bg-[#6ECB9E] p-10 rounded-full'>
                                                <Image source={icons.customer} resizeMode='contain' style={{ width: 50, height: 50 }} />
                                            </View>
                                            <Text className='mt-5 text-lg font-semibold'>Customer</Text>
                                        </View>
                                    </Link>
                                </View>
                            </View>
                        )}
                    </View>
                </View>
            )}
        </View>
    )
}

export default Login