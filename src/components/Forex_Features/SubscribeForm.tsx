'use client'
import CustomInput from '../Forms/CustomInput';
import CustomForm from '../Forms/CustomForm';
import { FieldValues } from 'react-hook-form';
import { CiMail } from "react-icons/ci";
import { Button } from '../ui/button';
import { useTranslations } from 'next-intl';

const defaultValues = {
    email: "",
}
export default function SubscribeForm() {
    const t = useTranslations('Subscribe');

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
                    placeholder={t('emailPlaceholder')}
                    Icon={<CiMail />}
                    RightIconWidth={126}
                    RightIcon={<Button>{t('subscribeButton')}</Button>}
                ></CustomInput>
            </CustomForm>
        </div>
    );
}