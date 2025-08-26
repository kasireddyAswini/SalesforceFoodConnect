import icons from '@/constants/icons';
import { useState } from 'react';
import { View, Text, ScrollView, TextInput, Image } from 'react-native'


const DistributorSignUp = () => {
    const [activePage, setActivePage] = useState('Personal Info');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [country,setCountry] = useState('');
    const [state, setState] = useState('');
    const [district, setDistrict] = useState('');
    const [zipCode, setZipCode] = useState('');
    const [address, setAddress] = useState('');
    const [billingAddress, setBillingAddress] = useState('');
    const [pickUpAddress, setPickUpAddress] = useState('');
    const [companyType, setCompanyType] = useState('');
    const [distributorCompanyName, setDistributorCompanyName] = useState('');
    const [distributorType, setDistributorType] = useState('');
    const [distributorClassification, setDistributorClassification] = useState('');
    const [taxId, setTaxId] = useState('');
    const [coExistenceBusiness, setCoExistenceBusiness] = useState();
    const [bankName, setBankName] = useState('');
    const [bankAccountNo, setBankAccountNo] = useState('');
    const [bankAddress, setBankAddress] = useState('');
    const [bankRoutingNo, setBankRoutingNo] = useState('');
    const [promoterName, setPromoterName] = useState('');
    const [promoterPhone, setPromoterPhone] = useState('');
    const [promoterEmail, setPromoterEmail] = useState('');

    const details = [
        { id: 1, name: 'Personal Info', image: icons.user, status: 'pending',
            fields: [
                { id: 1, name: 'First Name', value: firstName, field: 'firstName', fieldType: 'text' },
                { id: 2, name: 'Last Name', value: lastName, field: 'lastName', fieldType: 'text' },
                { id: 3, name: 'Phone Number', value: phoneNumber, field: 'phoneNumber', fieldType: 'numeric', maxLength: 10 },
                { id: 4, name: 'Email', value: email, field: 'email', fieldType: 'text' },
                { id: 5, name: 'Password', value: password, field: 'password', fieldType: 'text' },
                { id: 6, name: 'Confirm Password', value: confirmPassword, field: 'confirmPassword', fieldType: 'text' },
        ] },
        { id: 2, name: 'Address', image: icons.address, status: 'pending',
            fields: [
                { id: 1, name: 'Country', value: country, field: 'country', fieldType: 'select' },
                { id: 2, name: 'State', value: state, field: 'state', fieldType: 'select' },
                { id: 3, name: 'District', value: district, field: 'district', fieldType: 'select' },
                { id: 4, name: 'Zip Code', value: zipCode, field: 'zipCode', fieldType: 'text' },
                { id: 5, name: 'Address', value: address, field: 'address', fieldType: 'text' },
                { id: 6, name: 'Billing Address', value: billingAddress, field: 'billingAddress', fieldType: 'text' },
        ]
         },
        // { id: 3, name: 'Business', image: icons.business, status: 'pending',
        //     fields: [
                
        //     ]
        //  },
        { id: 4, name: 'Company Details', image: icons.company, status: 'pending',
            fields: [
                { id: 1, name: 'Type of Company', value: companyType, field: 'companyType', fieldType: 'select' },
                { id: 2, name: 'Distributor Company Name', value: distributorCompanyName, field: 'distributorCompanyName', fieldType: 'select' },
                { id: 3, name: 'Type of Distributor', value: distributorType, field: 'distributorType', fieldType: 'select' },
                { id: 4, name: 'Distributor Classification', value: distributorClassification, field: 'distributorClassification', fieldType: 'select' },
                { id: 5, name: 'Tax ID', value: taxId, field: 'taxId', fieldType: 'text' }
            ]
         },
        { id: 5, name: 'Bank Details', image: icons.bank, status: 'pending',
            fields: [
                { id: 1, name: 'Bank Name', value: bankName, field: 'bankName', fieldType: 'text' },
                { id: 2, name: 'Bank Account No', value: bankAccountNo, field: 'bankAccountNo', fieldType: 'text' },
                { id: 3, name: 'Bank Address', value: bankAddress, field: 'bankAddress', fieldType: 'text' },
                { id: 4, name: 'Bank Routing No', value: bankRoutingNo, field: 'bankRoutingNo', fieldType: 'text' },
            ]
         },
        { id: 6, name: 'Promoter Details', image: icons.company, status: 'pending',
            fields: [
                { id: 1, name: 'Promoter Name', value: promoterName, field: 'promoterName', fieldType: 'text' },
                { id: 2, name: 'Promoter Phone', value: promoterPhone, field: 'promoterName', fieldType: 'text' },
                { id: 3, name: 'Promoter Email', value: promoterEmail, field: 'promoterEmail', fieldType: 'text' },

            ]
         },
    ];

    const coExistenceBusinesses = [
        { id: 1, name: 'Restaurant', checked: false },
        { id: 2, name: 'Grocery Store', checked: false },
        { id: 3, name: 'Retail Outlet', checked: false },
        { id: 4, name: 'Cold Storage', checked: false },
        { id: 5, name: 'Jewellery', checked: false },
        { id: 6, name: 'Residential', checked: false },
    ];

    const onInputChange = (text:string, field:string) => {
        if(field === 'firstName'){
            if(!/^[a-zA-Z]*$/.test(text)) return;
            setFirstName(text);
            return;
        }
        if(field === 'lastName'){
            if(!/^[a-zA-Z]*$/.test(text)) return;
            setLastName(text);
        }
        if(field === 'phoneNumber'){
            if(!/^[0-9]*$/.test(text)) return;
            setPhoneNumber(text);
            return;
        }
        if(field === 'email'){
            if(!/^[a-zA-z0-9.@]*$/.test(text)) return;
            setEmail(text);
            return;
        }
        if(field === 'password'){
            setPassword(text);
            return;
        }

        if(field === 'confirmPassword'){
            setConfirmPassword(text);
        }
        if(field == 'bankName'){
            if(!/^[A-Za-z]*$/.test(text)) return;
            setBankName(text);
            return;
        }
        if(field == 'bankAccountNo'){
            if(!/^[0-9]*$/.test(text)) return;
            setBankAccountNo(text);
            return;
        }
        if(field == 'bankAddress'){
            if(!/^[A-Za-z,-/s0-9:]*$/.test(text)) return;
            setBankAddress(text);
            return;
        }
        if(field == 'bankRoutingNo'){
            if(!/^[0-9a-zA-Z]*$/.test(text)) return;
            setBankRoutingNo(text);
            return;
        }
        if(field == 'promoterName'){
            if(!/^[A-Za-z]*$/.test(text)) return;
            setPromoterName(text);
            return;
        }
        if(field =='promoterPhone'){
            if(!/^[0-9]{10}$/.test(text)) return; 
            setPromoterPhone(text);
            return;
        }
        if(field == 'promoterEmail'){
            if(!/^[a-zA-z0-9.@]$/.test(text)) return;
            setPromoterEmail(text);
            return;
        }
    }
    return (
        <ScrollView className='bg-white'>
            <View className='bg-white overflow-hidden'>
                <View className='absolute -right-2/3 -top-[35%]'>
                    <View className='bg-[#F8F9FF] h-[600px] w-[600px] rounded-full'>

                    </View>
                </View>
                <View className='p-5'>
                    <Text className="text-2xl text-[#4AB7B6] font-bold">Miracle<span className="text-[#FDAA5D]">Mango</span></Text>
                </View>

                <View className='mt-5'>
                    <Text className='text-2xl text-[#2A2A2A] font-bold text-center'>{activePage}</Text>
                </View>


            <View className='p-5 flex flex-row  items-start justify-start gap-2'>
                <View className='flex items-center justify-start'>
                    {details.map((item, index) => (
                        <View key={index} className='flex items-center justify-center'>
                            {item.status === 'pending' ? (
                                <button className={`p-2 border border-black rounded-full ${item.name === activePage && 'bg-[#6ECB9E]'}`} style={{ borderColor: 'black' }} onClick={() => setActivePage(item.name)}>
                                <Image source={item.image} resizeMode='contain' style={{ width: 25, height: 25 }} />
                            </button>
                            ) : (
                                <button className={`p-2 border border-black rounded-full bg-[#6ECB9E]`} style={{ borderColor: 'black' }} onClick={() => setActivePage(item.name)}>
                                    <Image source={icons.check} resizeMode='contain' style={{ width: 25, height: 25 }} />
                                </button>
                            )}
                            <Text className='font-semibold mt-1 text-xs'>{item.name}</Text>

                            {(details.length - 1 != index ) && <View className='' style={{ 
                                width: 6,
                                height: 50, 
                                backgroundColor: '#0000005C', 
                                marginTop: 10, 
                                marginBottom: 10 
                                }}>

                            </View>}
                        </View>
                    ))}
                </View>
                <View className='px-5'>
                    {details.filter(item => item.name === activePage).map((item) => (
                        <View key={item.id} className='gap-5'>
                            {item.fields?.map((field) => (
                                <View key={field.id} className=''>
                                    <label className='font-semibold'>{field.name}</label>
                                    <TextInput
                                    className='px-5 py-4 border border-[#D1D1D1] rounded-xl outline-none focus:outline-[#6ECB9E] text-lg placeholder:text-[#696969]'
                                    placeholder={field.name}
                                    value={field.value}
                                    onChangeText={(text) => onInputChange(text, field.field)}
                                    keyboardType={field.name === 'phoneNumber' ? 'numeric' : 'default'}
                                    maxLength={field?.maxLength}
                                    />
                                </View>
                            ))}
                            {item.name === 'Company Details' && (
                                <View className=' py-4 border border-[#D1D1D1] rounded-xl'>
                                    <View className='border-b border-[#D1D1D1] p-3'>
                                        <Text className='text-[#2A2A2A] text-lg font-semibold text-center'>CoExistence Business</Text>
                                    </View>
                                    <View className='mt-3 px-5 grid grid-cols-2'>
                                        {coExistenceBusinesses.map((business) => (
                                            <View key={business.id} className='flex flex-row items-center justify-start gap-2'>
                                                <input type="checkbox" className='' />
                                                <View className=''>
                                                    <Text>{business.name}</Text>
                                                </View>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            )}
                            
                            {item.name === 'Promoter Details' && (
                                <View>
                                    <button className='bg-[#6ECB9E] py-4 rounded-xl font-medium text-white'>Submit</button>
                                </View>
                            )}
                        </View>
                    ))}
                </View>
            </View>
            </View>
        </ScrollView>
    )
}

export default DistributorSignUp