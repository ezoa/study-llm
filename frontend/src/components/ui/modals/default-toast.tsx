interface DefaultMsgToastProps {
	title?: string;
	message?: string;
	status?: "success" | "error";
}

export function DefaultMsgToast({ message, title, status }: DefaultMsgToastProps) {
	if (status == "success") {
		return (
			<div className="p-4 border rounded-lg grid place-items-center bg-white min-h-[300px] min-w-[300px] shadow-lg">
				<div className="flex flex-col gap-5 items-center">
                    <img src="/images/undraw_check-boxes_ewf2.svg" className="w-[200px]"  />
                    {title && <h3 className="text-lg font-semibold">{title}</h3>}
					{message && <p className="">{message}</p>}
				</div>
			</div>
		);
	}
	return (
		<div className="flex flex-col p-4 border rounded-lg shadow bg-white">
			{title && <h3 className="text-lg font-semibold">{title}</h3>}
			{message && <p className="">{message}</p>}
		</div>
	);
}
