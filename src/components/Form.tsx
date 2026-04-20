import { useToast } from "@/hooks/use-toast";
import { formSchema as schema } from "@/lib/validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { type SubmitHandler, useForm } from "react-hook-form";
import type { z } from "zod";

type Inputs = z.infer<typeof schema>;

export default function Form() {
    const { toast } = useToast();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<Inputs>({
        resolver: zodResolver(schema),
    });

    const onSubmit: SubmitHandler<Inputs> = (data) => {
        toast({
            title: "Form Submitted Successfully",
            description: (
                <div className="w-80">
                    <pre>{JSON.stringify(data, null, 2)}</pre>
                </div>
            ),
            variant: "success",
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex flex-col">
                <label htmlFor="firstName">First Name *</label>
                <input id="firstName" type="text" className="border" {...register("firstName")}/>
                {errors.firstName && <p className="text-red-500">{errors.firstName.message}</p>}
            </div>
            <div className="flex flex-col">
                <label htmlFor="lastName">Last Name *</label>
                <input id="lastName" type="text" className="border" {...register("lastName")}/>
                {errors.lastName && <p className="text-red-500">{errors.lastName.message}</p>}
            </div>
            <div className="flex flex-col">
                <label htmlFor="email">Email *</label>
                <input id="email" type="text" className="border" {...register("email")}/>
                {errors.email && <p className="text-red-500">{errors.email.message}</p>}
            </div>

            <div className="flex flex-col">
                <label htmlFor="password">Password *</label>
                <input id="password" type="password" className="border" {...register("password")}/>
                {errors.password && <p className="text-red-500">{errors.password.message}</p>}
            </div>
            
            <div className="flex flex-col">
                <label htmlFor="confirmPassword">Confirm Password *</label>
                <input id="confirmPassword" type="password" className="border" {...register("confirmPassword")}/>
                {errors.confirmPassword && <p className="text-red-500">{errors.confirmPassword.message}</p>}
            </div>
            <div className="flex flex-col">
                <label htmlFor="subscribe">Subscribe</label>
                <input id="subscribe" type="checkbox" className="border" {...register("subscribe")}/>
            </div>
            <div className="flex flex-col">
                <label htmlFor="birthday">Date of Birth *</label>
                <input id="birthday" type="date" className="border" {...register("birthDate")}/>
            </div>
            <div className="flex flex-col">
                <label htmlFor="role">Role</label>
                <select id="role" {...register("role")}>
                    <option value="blank" className="border">Blank</option>
                    <option value="student" className="border">Student</option>
                    <option value="educator" className="border">Educator</option>
                    <option value="parent or guardian" className="border">Parent or Guardian</option>
                </select>
            </div>
            <button
                type="submit"
                className="rounded-md bg-primary p-2 text-primary-foreground"
            >
                Submit
            </button>
        </form>
    );
}
