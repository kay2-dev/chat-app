import { useForm } from "react-hook-form";
import { loginSchema, type TLoginValues } from "../../../lib/zod.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthForm, { type formField } from "../component/AuthForm";



// USERNAME AND EMAIL ARE OPTIONAL CREATING A UNIQUIE TO MANAGE IF USERNAME CONNECT TO THE RIGHT FORM CONTROLLER AND ALSO FOR THE EMAIL

const loginFields: formField<TLoginValues>[] = [
    {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "Enter your email"
    },
    {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "Enter your password"
    }
]


export const LoginView = () => {

    const form = useForm<TLoginValues>({
        resolver: zodResolver(loginSchema), defaultValues: {
            email: '',
            password: '',
            username:'',
    }})
    
    const onSubmit = (value: TLoginValues) => {
        console.log("Login form submitted with values:", value);
    }
	return <AuthForm<TLoginValues> fields={loginFields} onSubmit={onSubmit} form={form} />;
};
