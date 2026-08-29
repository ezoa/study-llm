interface PageLoaderProps {}

export const PageLoader: React.FC<PageLoaderProps> = ({}) => {
	return (
		<div className="w-screen h-screen grid place-items-center">
			<div className="flex flex-col gap-5 items-center">
				<img src="/images/logo2.png" width={220} alt="" />
				<p className="text-lg">Chargement ...</p>
			</div>
		</div>
	);
};
