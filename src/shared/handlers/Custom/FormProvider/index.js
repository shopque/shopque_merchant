import { FormProvider as RHFProvider } from "react-hook-form";

export default function FormProvider({ children, onSubmit, methods, className }) {
  if (!methods) {
    console.error("Form methods are not provided!");
    return null;
  }

  return (
    <RHFProvider {...methods}>
      <form 
        onSubmit={methods.handleSubmit(onSubmit)} 
        className={`form-provider ${className || ""}`}
        noValidate
      >
        {children}
      </form>
    </RHFProvider>
  );
}
