import {   type FieldValues, type Path, type UseFormReturn } from "react-hook-form";
import {
    Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage
} from "../../../components/ui/form";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";


export type formField<T extends FieldValues> = {
	name: Path<T>;
	label: string;
	type: string;
	placeholder?: string;
}

interface IAuthFormProps<T extends FieldValues> {
	fields: formField<T>[];
    onSubmit: (value: T) => void;
    form: UseFormReturn<T>
}




function AuthForm<T extends FieldValues> ({ fields, onSubmit, form,  }: IAuthFormProps<T>) {
    return (
        <Form {...form}>
            <form onSubmit={ form.handleSubmit(onSubmit) } className="space-y-4">
                { form.formState.errors.root?.message && <p>{form.formState.errors.root.message}</p>}
                { fields.map((field1) => (
                    <FormField key={field1.name} name={ field1.name } control={ form.control } render={ ({ field }) => (
                    <FormItem>
                            <FormLabel>{ field1.label}</FormLabel>
                        <FormControl>
                            <Input type={field1.type}  placeholder={field1.placeholder}  {...field}/>
                        </FormControl>
                        <FormMessage />
                    </FormItem>    
                   )}/>       
                )) }
                <Button type="submit" className="bg-blue-400">Submit</Button>
            </form>
        </Form>
    );
}

export default AuthForm;
