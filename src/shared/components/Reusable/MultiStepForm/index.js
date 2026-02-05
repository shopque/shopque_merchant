'use client';
import * as React from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'next/navigation';
import Toaster from '@/shared/handlers/Custom/Toaster';
import styles from './style.module.scss';
import { Button } from '@/shared/components/Reusable/button';
import FormProvider from '@/shared/handlers/Custom/FormProvider';
import Input from '@/shared/handlers/Custom/Input';

export default function MultiStepForm({
    title,
    steps = [], // Array of step objects
    defaultValues = {}, // initial form values
    onFinish, // optional callback after all steps
    onFinishNextStep = { reset: false, goToFirstStep: false }, // optional action after finishing all steps
    onModalConfirm, // Generic callback for all modal confirmations
}) {
    const router = useRouter();
    const [stepIndex, setStepIndex] = useState(0);
    const currentStep = steps[stepIndex];
    const [activeDropdown, setActiveDropdown] = useState(null);
    // Initialize react-hook-form for current step validation
    const methods = useForm({
        resolver: currentStep?.validationSchema ? yupResolver(currentStep.validationSchema) : undefined,
        defaultValues,
        mode: 'onBlur',
    });

    const { handleSubmit, trigger, reset } = methods;

    // Go to next step after validation
    const handleNext = async () => {
        const valid = await trigger();
        if (!valid) return; // stop if validation fails

        // Call onSubmitApi for the current step if it exists
        if (currentStep.onSubmitApi) {
            await handleSubmitCurrent(methods.getValues());
        }

        if (stepIndex === steps.length - 1) {
            await onFinish(methods.getValues());
            if (onFinishNextStep.reset) reset(onFinishNextStep?.newValues || defaultValues);
            if (onFinishNextStep.goToFirstStep) setStepIndex(0);

            return;
        }

        if (stepIndex < steps.length - 1) setStepIndex((s) => s + 1);

    };

    // Go to previous step
    const handlePrevious = () => {
        if (stepIndex > 0) setStepIndex((s) => s - 1);
    };

    // Submit the current step (calls API if provided)
    const handleSubmitCurrent = async (data) => {
        try {
            if (currentStep.onSubmitApi) {
                const response = await currentStep.onSubmitApi(data);
                if (response?.status === 'success') {
                    Toaster({ type: 'success', text: response.message || 'Success!' });
                    if (response.redirect) router.push(response.redirect);
                }
            }
        } catch (err) {
            Toaster({ type: 'error', text: err.message || 'Submission failed' });
            console.error(err);
        }
    };

    return (
        <div className={styles.container}>
            {title && <p className={styles.title}>{title}</p>}

            <FormProvider methods={methods} onSubmit={handleSubmit(handleSubmitCurrent)}>
                {currentStep.fields.map((field) => (
                    <Input
                        key={field.name}
                        name={field.name}
                        type={field.type}
                        placeholder={field.placeholder}
                        options={field.options}
                        multiSelect={field.multiSelect}
                        modalConfig={field.modalConfig}
                        activeDropdown={activeDropdown}
                        onModalConfirm={onModalConfirm}
                        setActiveDropdown={setActiveDropdown}
                        disabled={field.disabled}
                        optionDisplay={field.optionDisplay}
                        helperText={field.helperText}
                        />
                ))}

                <div className={`${styles.actions} ${steps.length > 0 && 'flex gap-3'}`}>
                    {stepIndex > 0 && (
                        <Button
                            size="full"
                            type="button"
                            className='bg-[#007bff] hover:bg-[#0056b3]'
                            onClick={handlePrevious}
                        >
                            Previous
                        </Button>
                    )}

                    <Button
                        size="full"
                        type="button"
                        className='bg-[#007bff] hover:bg-[#0056b3]'
                        onClick={handleNext}
                    >
                        {stepIndex < steps.length - 1
                            ? currentStep.nextButtonText || 'Next'
                            : currentStep.submitButtonText || 'Submit'}
                    </Button>
                </div>
            </FormProvider>
        </div>
    );
}
