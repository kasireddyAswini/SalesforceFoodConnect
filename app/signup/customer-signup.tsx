import { View, Text, TextInput, ScrollView } from 'react-native'
import React, { useState } from 'react'

const CustomerSignUp = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [email, setEmail] = useState('');
    const [country, setCountry] = useState('');
    const [state, setState] = useState('');
    const [district, setDistrict] = useState('');

    return (
        <ScrollView>
            <View className='bg-white h-screen overflow-hidden'>
                <View className='absolute -right-2/3 -top-[35%]'>
                    <View className='bg-[#F8F9FF] h-[600px] w-[600px] rounded-full'>

                    </View>
                </View>
                <View className='p-5'>
                    <Text className="text-2xl text-[#FDAA5D] font-bold">Miracle<span className="text-[#4AB7B6]">Mango</span></Text>
                </View>

                <View className='mt-5'>
                    <Text className='text-3xl text-[#2A2A2A] font-bold text-center'>Register</Text>
                </View>

                <form className='px-10 mt-8 space-y-5'>
                    <View>
                        <label className='text-[#2A2A2A] font-medium'>First Name</label>
                        <TextInput placeholder='John' className='bg-[#FDFDFD] px-5 py-3 rounded-xl border border-[#D1D1D1] text-lg placeholder:text-[#696969] mt-2 outline-none focus:outline-[#6ECB9E]' />
                    </View>
                    <View>
                        <label className='text-[#2A2A2A] font-medium'>Last Name</label>
                        <TextInput placeholder='Vesli Chitri' className='bg-[#FDFDFD] px-5 py-3 rounded-xl border border-[#D1D1D1] text-lg placeholder:text-[#696969] mt-2 outline-none focus:outline-[#6ECB9E]' />
                    </View>
                    <View>
                        <label className='text-[#2A2A2A] font-medium'>Phone Number</label>
                        <View className='flex flex-row items-center justify-center gap-5'>
                            <select className='bg-[#FDFDFD] px-2 py-3 rounded-xl border border-[#D1D1D1]' disabled >
                                <option value="+91">+91</option>
                            </select>
                            <TextInput
                                placeholder='0123456789'
                                className='bg-[#FDFDFD] px-5 py-3 w-full rounded-xl border border-[#D1D1D1] text-lg placeholder:text-[#696969] mt-2 outline-none focus:outline-[#6ECB9E]' />
                        </View>
                    </View>
                    <View>
                        <label className='text-[#2A2A2A] font-medium'>Phone Number</label>
                        <TextInput
                            placeholder='abc@gmail.com'
                            className='bg-[#FDFDFD] px-5 py-3 rounded-xl border border-[#D1D1D1] text-lg placeholder:text-[#696969] mt-2 outline-none focus:outline-[#6ECB9E]' />
                    </View>
                    <View className='relative'>
                        <select className='bg-[#FDFDFD] px-5 py-3 rounded-xl border border-[#D1D1D1]  placeholder:text-[#696969] mt-2 outline-none focus:outline-[#6ECB9E]'>
                            <option value="">Country</option>
                            <option value="INDIA">INDIA</option>
                        </select>
                    </View>
                    <View className='relative'>
                        <select className='bg-[#FDFDFD] px-5 py-3 rounded-xl border border-[#D1D1D1]  placeholder:text-[#696969] mt-2 outline-none focus:outline-[#6ECB9E]'>
                            <option value="">State</option>
                            <option value="AP">Andhra Pradesh</option>
                        </select>
                    </View>
                    <View className='relative'>
                        <select className='bg-[#FDFDFD] px-5 py-3 rounded-xl border border-[#D1D1D1]  placeholder:text-[#696969] mt-2 outline-none focus:outline-[#6ECB9E]'>
                            <option value="">District</option>
                            <option value="Visakhapatnam">Visakhapatnam</option>
                        </select>
                    </View>

                    <View>
                        <button className='bg-[#6ECB9E] w-full py-4 text-white font-medium rounded-2xl'>
                            Sign Up
                        </button>
                    </View>
                </form>

            </View>
        </ScrollView>
    )
}

export default CustomerSignUp