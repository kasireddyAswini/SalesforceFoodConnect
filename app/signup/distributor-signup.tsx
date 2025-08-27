import icons from '@/constants/icons';
import React from 'react';
import { useState } from 'react';
import { View, Text, ScrollView, TextInput, Image, TouchableOpacity, Switch } from 'react-native';

const DistributorSignUp = () => {
    const [activePage, setActivePage] = useState('Personal Info');

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phoneNumber: '',
        email: '',
        password: '',
        confirmPassword: '',
        country: '',
        state: '',
        district: '',
        zipCode: '',
        address: '',
        billingAddress: '',
        pickUpAddress: '',
        companyType: '',
        distributorCompanyName: '',
        distributorType: '',
        distributorClassification: '',
        taxId: '',
        coExistenceBusiness: [],
        bankName: '',
        bankAccountNo: '',
        bankAddress: '',
        bankRoutingNo: '',
        promoterName: '',
        promoterPhone: '',
        promoterEmail: '',
    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const details = [
        {
            id: 1,
            name: 'Personal Info',
            image: icons.user,
            status: 'pending',
            fields: [
                { id: 1, name: 'First Name', field: 'firstName', fieldType: 'text' },
                { id: 2, name: 'Last Name', field: 'lastName', fieldType: 'text' },
                { id: 3, name: 'Phone Number', field: 'phoneNumber', fieldType: 'numeric', maxLength: 10 },
                { id: 4, name: 'Email', field: 'email', fieldType: 'text' },
                { id: 5, name: 'Password', field: 'password', fieldType: 'text' },
                { id: 6, name: 'Confirm Password', field: 'confirmPassword', fieldType: 'text' },
            ],
        },
        {
            id: 2,
            name: 'Address',
            image: icons.address,
            status: 'pending',
            fields: [
                { id: 1, name: 'Country', field: 'country', fieldType: 'text' },
                { id: 2, name: 'State', field: 'state', fieldType: 'text' },
                { id: 3, name: 'District', field: 'district', fieldType: 'text' },
                { id: 4, name: 'Zip Code', field: 'zipCode', fieldType: 'text' },
                { id: 5, name: 'Address', field: 'address', fieldType: 'text' },
                { id: 6, name: 'Billing Address', field: 'billingAddress', fieldType: 'text' },
            ],
        },
        {
            id: 4,
            name: 'Company Details',
            image: icons.company,
            status: 'pending',
            fields: [
                { id: 1, name: 'Type of Company', field: 'companyType', fieldType: 'text' },
                { id: 2, name: 'Distributor Company Name', field: 'distributorCompanyName', fieldType: 'text' },
                { id: 3, name: 'Type of Distributor', field: 'distributorType', fieldType: 'text' },
                { id: 4, name: 'Distributor Classification', field: 'distributorClassification', fieldType: 'text' },
                { id: 5, name: 'Tax ID', field: 'taxId', fieldType: 'text' },
            ],
        },
        {
            id: 5,
            name: 'Bank Details',
            image: icons.bank,
            status: 'pending',
            fields: [
                { id: 1, name: 'Bank Name', field: 'bankName', fieldType: 'text' },
                { id: 2, name: 'Bank Account No', field: 'bankAccountNo', fieldType: 'numeric', maxLength: 12 },
                { id: 3, name: 'Bank Address', field: 'bankAddress', fieldType: 'text' },
                { id: 4, name: 'Bank Routing No', field: 'bankRoutingNo', fieldType: 'text', maxLength: 9 },
            ],
        },
        {
            id: 6,
            name: 'Promoter Details',
            image: icons.company,
            status: 'pending',
            fields: [
                { id: 1, name: 'Promoter Name', field: 'promoterName', fieldType: 'text' },
                { id: 2, name: 'Promoter Phone', field: 'promoterPhone', fieldType: 'numeric', maxLength: 10 },
                { id: 3, name: 'Promoter Email', field: 'promoterEmail', fieldType: 'text' },
            ],
        },
    ];

    const coExistenceBusinesses = [
        { id: 1, name: 'Restaurant' },
        { id: 2, name: 'Grocery Store' },
        { id: 3, name: 'Retail Outlet' },
        { id: 4, name: 'Cold Storage' },
        { id: 5, name: 'Jewellery' },
        { id: 6, name: 'Residential' },
    ];

    const patterns: { [key: string]: RegExp } = {
        bankName: /^[A-Za-z]*$/,
        bankAccountNo: /^[0-9]*$/,
        bankAddress: /^[A-Za-z0-9\s,/-:]*$/,
        bankRoutingNo: /^[0-9]*$/,
        promoterName: /^[A-Za-z]*$/,
        promoterPhone: /^[0-9]*$/,
        promoterEmail: /^[\w.@]*$/,
    };


    // ✅ Common validation function
    const validateField = (field: string, value: string) => {
        if (field === "bankAccountNo") {
            if (value.length !== 12) {
                return "Account Number should be 12 digits";
            }
        }

        if (field === "bankRoutingNo") {
            if (value.length !== 9) {
                return "Routing Number should be 9 digits";
            }
        }
        if (field === "promoterPhone") {
        if (value.length !== 10) {
            return "Phone Number should be 10 digits";
        }
    }

        return ""; // no error
    };
    // Handle input change with real-time validation
    const onInputChange = (text: string, field: string) => {
        if (field === "bankAddress" && text.startsWith(" ")) {
            setErrors(prev => ({ ...prev, [field]: "Address cannot start with space" }));
            return;
        }

        if (field === "bankAccountNo") {
            if (!/^\d*$/.test(text)) {
                setErrors(prev => ({ ...prev, [field]: "Only digits allowed" }));
                return;
            }
            if (text.length > 12) return;  // restrict to max 12 digits

            // ✅ Only set error when length < 12 and not empty
            setErrors(prev => ({
                ...prev,
                [field]: text.length > 0 && text.length < 12 ? "Account Number should be 12 digits" : ""
            }));
        }

        if (field === "bankRoutingNo") {
            if (!/^\d*$/.test(text)) {
                setErrors(prev => ({ ...prev, [field]: "Only digits allowed" }));
                return;
            }
            if (text.length > 9) return;  // restrict to max 9 digits

            // ✅ Only set error when length < 9 and not empty
            setErrors(prev => ({
                ...prev,
                [field]: text.length > 0 && text.length < 9 ? "Routing Number should be 9 digits" : ""
            }));
        }
        if (field === "promoterPhone") {
            if (!/^\d*$/.test(text)) {
                setErrors(prev => ({ ...prev, [field]: "Only digits allowed" }));
                return;
            }
            if (text.length > 10) return;  // restrict to max 10 digits

            // ✅ Only set error when length < 10 and not empty
            setErrors(prev => ({
                ...prev,
                [field]: text.length > 0 && text.length < 10 ? "Phone Number should be 10 digits" : ""
            }));
        }

        // Allow only valid characters for other fields
        if (patterns[field] && !patterns[field].test(text)) {
            setErrors(prev => ({ ...prev, [field]: "Only valid characters allowed" }));
            return; // Block invalid characters
        } else {
            setErrors(prev => ({ ...prev, [field]: "" }));
        }

        setFormData(prev => ({ ...prev, [field]: text }));
    };

    const onInputBlur = (field: string, value: string) => {
        const errorMsg = validateField(field, value);
        setErrors(prev => ({ ...prev, [field]: errorMsg }));
    };




    const handleSubmit = () => {
        console.log('Form Data:', formData);
        alert('Form submitted successfully!');
    };

    return (
        <ScrollView className="bg-white">
            <View className="bg-white overflow-hidden">
                <View className="absolute -right-2/3 -top-[35%]">
                    <View className="bg-[#F8F9FF] h-[600px] w-[600px] rounded-full" />
                </View>

                <View className="p-5">
                    <Text className="text-2xl text-[#4AB7B6] font-bold">
                        Miracle<span className="text-[#FDAA5D]">Mango</span>
                    </Text>
                </View>

                <View className="mt-5">
                    <Text className="text-2xl text-[#2A2A2A] font-bold text-center">{activePage}</Text>
                </View>

                <View className="p-5 flex flex-row items-start justify-start gap-2">
                    {/* Sidebar */}
                    <View className="flex items-center justify-start">
                        <Text>{details.map((item, index) => (
                            <View key={index} className="flex items-center justify-center">
                                <TouchableOpacity
                                    className={`p-2 border border-black rounded-full ${item.name === activePage ? 'bg-[#6ECB9E]' : ''}`}
                                    onPress={() => setActivePage(item.name)}
                                >
                                    <Image source={item.image} resizeMode="contain" style={{ width: 25, height: 25 }} />
                                </TouchableOpacity>
                                <Text className="font-semibold mt-1 text-xs">{item.name}</Text>

                                <Text>{index < details.length - 1 && (
                                    <View
                                        style={{
                                            width: 6,
                                            height: 50,
                                            backgroundColor: '#0000005C',
                                            marginTop: 10,
                                            marginBottom: 10,
                                        }}
                                    />
                                )}</Text>
                            </View>
                        ))}</Text>
                    </View>

                    {/* Form */}
                    <View className="px-5 flex-1">
                        <Text>{details.filter(item => item.name === activePage).map(item => (
                            <View key={item.id} className="gap-5">
                                <Text>{item.fields.map(field => (
                                    <View key={field.id}>
                                        <Text className="font-semibold">{field.name}</Text>
                                        <TextInput
                                            className="px-5 py-4 border border-[#D1D1D1] rounded-xl outline-none focus:outline-[#6ECB9E] text-lg placeholder:text-[#696969]"
                                            placeholder={field.name}
                                            value={formData[field.field]}
                                            onChangeText={(text) => onInputChange(text, field.field)}
                                            onBlur={() => onInputBlur(field.field, formData[field.field])} 
                                            keyboardType={field.fieldType === 'numeric' ? 'numeric' : 'default'}
                                            maxLength={field?.maxLength}
                                        />

                                        <Text>{errors[field.field] && <Text className="text-red-500">{errors[field.field]}</Text>}</Text>
                                    </View>
                                ))}</Text>

                                <Text>{item.name === 'Company Details' && (
                                    <View className="py-4 border border-[#D1D1D1] rounded-xl">
                                        <View className="border-b border-[#D1D1D1] p-3">
                                            <Text className="text-[#2A2A2A] text-lg font-semibold text-center">
                                                CoExistence Business
                                            </Text>
                                        </View>
                                        <View className="mt-3 px-5 grid grid-cols-2">
                                           <Text> {coExistenceBusinesses.map(business => (
                                                <View key={business.id} className="flex flex-row items-center gap-2">
                                                    <Switch
                                                        value={formData.coExistenceBusiness.includes(business.name)}
                                                        onValueChange={(val) => {
                                                            const updated = val
                                                                ? [...formData.coExistenceBusiness, business.name]
                                                                : formData.coExistenceBusiness.filter(b => b !== business.name);
                                                            setFormData(prev => ({ ...prev, coExistenceBusiness: updated }));
                                                        }}
                                                    />
                                                    <Text>{business.name}</Text>
                                                </View>
                                            ))}</Text>
                                        </View>
                                    </View>
                                )}</Text>

                                <Text>{item.name === 'Promoter Details' && (
                                    <TouchableOpacity
                                        className="bg-[#6ECB9E] py-4 rounded-xl font-medium text-white items-center"
                                        
                                        onPress={handleSubmit}
                                    >
                                        <Text className="text-white font-semibold text-lg">Submit</Text>
                                    </TouchableOpacity>
                                )}</Text>
                            </View>
                        ))}</Text>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
};

export default DistributorSignUp;
