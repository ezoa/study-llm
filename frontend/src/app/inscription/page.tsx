import InscriptionForm from "@/components/layout/InscriptionForm";

export default function InscriptionPage() {
	return (
		<div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
			<div className="flex w-full max-w-sm flex-col gap-6">
				<div className="grid place-items-center">
					<img src="/images/logo2.png" width={120} alt="" />
				</div>
				<InscriptionForm />
			</div>
		</div>
	);
}
