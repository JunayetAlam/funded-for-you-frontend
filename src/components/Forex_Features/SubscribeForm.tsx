'use client'
import CustomInput from '../Forms/CustomInput';
import CustomForm from '../Forms/CustomForm';
import { FieldValues } from 'react-hook-form';
import { CiMail } from "react-icons/ci";
import { Button } from '../ui/button';
const defaultValues = {
    email: "",
}
export default function SubscribeForm() {
    const handleSubmit = async (data: FieldValues) => {
        console.log(data)
    }
    return (
        <div>
            <CustomForm
                onSubmit={handleSubmit}
                defaultValues={defaultValues}
                className=""
            >
                <CustomInput
                    type='email'
                    name='email'
                    fieldClassName='h-11'
                    placeholder='Your Email'
                    Icon={<CiMail />}
                    RightIconWidth={126}
                    RightIcon={<Button>Subscribe</Button>}

                ></CustomInput>
            </CustomForm>
        </div>
    );
}