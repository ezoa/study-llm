'use client';


import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import { useOtpForm } from "@/hooks/auth/useOtpForm";
import { Input } from "@/components/ui/shadcn/input";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";


export default function ConfirmPage() {
	const { form, onSubmit, loading, goBack } = useOtpForm();

	return (
		<div className="w-full h-screen sm:grid sm:place-items-center bg-gray-100">
			<main className="max-w-sm  h-screen sm:max-h-[320px] bg-white p-4 rounded-lg">
			<section className="p-3">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft size={18} className="cursor-pointer" onClick={goBack} />
					<h3 className="text-xl">Confirmation du compte </h3>
				</div>
				<p className="pl-3 mt-5">
					Nous vous avons envoyé un OTP par <span className="text-blue-700"> SMS. </span> <br /> Entre le et active ton compte{" "}
				</p>
			</section>

			<section className="p-5">
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
						<div className="grid gap-2">
							<FormField
								control={form.control}
								name="otp"
								render={({ field }) => (
									<FormItem>
										<FormLabel>OTP</FormLabel>
										<FormControl>
											<Input id="otp" type="input" {...field} placeholder="xxxxxx" required />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						<Button type="submit" className="w-full">
							{loading && <LineMdLoadingLoop />}
							{!loading && "Activer"}
						</Button>
					</form>
				</Form>
				<div></div>
			</section>
		</main>

		</div>
		
	);
}
