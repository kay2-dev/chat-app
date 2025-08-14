import { useForm } from "react-hook-form";
import { registerSchema, type TRegisterValues } from "../../../lib/zod.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthForm, { type formField } from "../component/AuthForm";
import { useAuth } from "../../../context/AuthContext";
import { parsedApiError } from "../../../lib/errorHandler";




const registerFields: formField<TRegisterValues>[] = [
    {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "Enter your email"
    },
    {
        name: "username",
        label: "username",
        type: "text",
        placeholder: "Enter your username"
    },
    {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "Enter your password"
    },
    {
        name: "confirmPassword",
        label: "confirmPassword",
        type: "password",
        placeholder: "confirmPassword"
    }
]


export const RegisterView = () => {

    const {register} = useAuth()

    const form = useForm<TRegisterValues>({
        resolver: zodResolver(registerSchema), defaultValues: {
            email: '',
            password: '',
            username: '',
            confirmPassword:'',
    }})
    
    const onSubmit = async (value: TRegisterValues) => {
       try {
           await register(value)        
       } catch (error)
       {
          const parsedError = parsedApiError(error)
          form.setError("root", {type:'server', message:parsedError.message})
       }
 }
    return <AuthForm<TRegisterValues> fields={registerFields} onSubmit={onSubmit} form={form} />;
};
