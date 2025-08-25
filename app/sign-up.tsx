import icons from '@/constants/icons'
import images from '@/constants/images'
import { Link, useRouter } from 'expo-router'
import { FormEvent, useState } from 'react'
import { View, Text, Image, TextInput } from 'react-native'

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [nameError, setNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');
    const router = useRouter();

    const onInputChange = (text: string, field: string) => {
        if (field === 'name') {
            if (!/^[a-zA-Z]*$/.test(text)) {
                setNameError('Only alphabets allowed');
                return;
            }
            setName(text);
            setNameError('');
        }
        if (field === 'email') {
            if (!/^[a-zA-Z@.0-9]*$/.test(text)) {
                setEmailError('Only A-Z,0-9,.,@ characters are allowed');
                return;
            }
            setEmail(text);
            setEmailError('');
        }
        if (field === 'password') {
            setPassword(text);
            setPasswordError('')
        }
        if (field === 'confirmPassword') {
            setConfirmPassword(text);
            console.log(confirmPassword, password);
            if(password === confirmPassword){
                setConfirmPasswordError('')
            } else {
                setConfirmPasswordError('Passwords Does not Match');
            }
        }
    }

    const handleRegister = (e: FormEvent) => {
        e.preventDefault();
        try {
            if (name.length < 2) {
                setNameError('Enter Valid Name');
                return;
            }
            if (!email.includes('@') || !email.includes('.')) {
                setEmailError('Enter Valid Email');
                return;
            }
            if (password.length < 8) {
                setPasswordError('Minimum 8 characters required');
                return;
            }
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <View className='bg-[#3B6046] h-screen'>
            <Text className='text-3xl font-bold mt-14 text-center text-white'>
                GrowNear
            </Text>

            <View className='absolute bottom-0 bg-white p-10 rounded-t-3xl w-full'>
                <Text className='text-2xl font-semibold text-center'>Create an Account</Text>
                <form onSubmit={(e) => handleRegister(e)}>
                    <View className='mt-10 space-y-5'>
                        <View>
                            <View className='flex flex-row items-center justify-center w-full relative'>
                                <Image source={icons.person} className='absolute left-3' />
                                <TextInput
                                    value={name}
                                    onChangeText={(text) => onInputChange(text, 'name')}
                                    className={`outline-none pl-16 pr-6 py-4 rounded-xl border border-neutral-400 text-lg w-full placeholder:text-gray-500 ${nameError ? 'outline-red-600' : 'focus:outline-[#3B6046]'}`}
                                    placeholder='Enter your name' />
                            </View>
                            {nameError.length > 0 && (
                                <Text className='text-red-600 font-semibold mt-2'>{nameError}</Text>
                            )}
                        </View>
                        <View>
                            <View className='flex flex-row items-center justify-center w-full relative'>
                                <Image source={icons.mail} className='absolute left-3' />
                                <TextInput
                                    value={email}
                                    onChangeText={(text) => onInputChange(text, "email")}
                                    className={`outline-none pl-16 pr-6 py-4 rounded-xl border border-neutral-400 text-lg w-full placeholder:text-gray-500 ${emailError ? 'outline-red-600' : 'focus:outline-[#3B6046]'}`}
                                    placeholder='Enter your email' />
                            </View>
                            {emailError.length > 0 && (
                                <Text className='text-red-600 font-semibold mt-2'>{emailError}</Text>
                            )}
                        </View>
                        <View>
                            <View className='flex flex-row items-center justify-center w-full relative'>
                                <Image source={icons.lock} className='absolute left-3' />
                                <TextInput
                                    value={password}
                                    onChangeText={(text) => onInputChange(text, 'password')}
                                    className={`outline-none pl-16 pr-6 py-4 rounded-xl border border-neutral-400 text-lg w-full placeholder:text-gray-500 ${passwordError ? 'outline-red-500' : 'focus:outline-[#3B6046]'}`}
                                    placeholder='Enter your password' />
                            </View>
                            {passwordError.length > 0 && (
                                <Text className='text-red-600 font-semibold mt-2'>{passwordError}</Text>
                            )}
                        </View>
                        <View>
                            <View className='flex flex-row items-center justify-center w-full relative'>
                                <Image source={icons.lock} className='absolute left-3' />
                                <TextInput
                                    value={confirmPassword}
                                    onChangeText={(text) => onInputChange(text, 'confirmPassword')}
                                    className={`outline-none pl-16 pr-6 py-4 rounded-xl border border-neutral-400 text-lg w-full placeholder:text-gray-500 ${confirmPasswordError ? 'outline-red-600': 'focus:outline-[#3B6046]'}`}
                                    placeholder='Confirm your password' />
                            </View>
                            {confirmPasswordError.length > 0 && (
                                <Text className='text-red-600 font-semibold mt-2'>{confirmPasswordError}</Text>
                            )}
                        </View>
                        <View className='flex flex-row items-center justify-between'>
                            <View className='flex flex-row items-center justify-start gap-2'>
                                <input type="checkbox" className='w-5 h-5 rounded-lg accent-[#3B6046]' />
                                <Text className='font-semibold'>I agree to the Terms of Service</Text>
                            </View>
                        </View>
                        <button className='py-4 w-full bg-[#3B6046] text-white rounded-lg cursor-pointer font-semibold'>Create account</button>
                    </View>
                </form>

                <View className='mt-5 flex flex-row items-center justify-center gap-5'>
                    <View className='w-[40%] h-0.5 bg-neutral-300'></View>
                    <Text className='font-semibold text-md'>Or</Text>
                    <View className='w-[40%] h-0.5 bg-neutral-300'></View>
                </View>

                <View className='flex flex-row items-center justify-center gap-7 mt-7'>
                    <button className='flex flex-row items-center justify-center gap-3 border w-full h-14 rounded-lg border-neutral-300 shadow-xs'>
                        <Image source={images.google} className='w-7 h-7 object-contain' style={{ width: 25, height: 25 }} />
                        <Text className='text-lg font-medium'>Google</Text>
                    </button>
                    <button className='flex flex-row items-center justify-center gap-3 border w-full h-14 rounded-lg border-neutral-300 shadow-xs'>
                        <Image source={images.facebook} className='w-7 h-7 object-contain' style={{ width: 30, height: 30 }} />
                        <Text className='text-lg font-medium'>Facebook</Text>
                    </button>
                </View>

                <View className='mt-10 flex items-center justify-center'>
                    <Text className='text-lg'>Already have an account? <Link href={'/sign-in'} className='text-[#3B6046] font-medium cursor-pointer'>Sign in</Link> </Text>
                </View>
            </View>
        </View>
    )
}

export default Register