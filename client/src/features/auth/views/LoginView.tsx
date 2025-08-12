import { useForm } from "react-hook-form";
import { loginSchema, type TLoginValues } from "../../../lib/zod.schema";
import { zodResolver } from "@hookform/resolvers/zod";

export const LoginView = () => {
    const form = useForm<TLoginValues>({resolver:zodResolver(loginSchema)})
	return <div />;
};
