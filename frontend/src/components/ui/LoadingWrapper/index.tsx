interface LoadingWrapperProps {
	loading: boolean;
	hasError: boolean;
    refresh?: () => void
	children?: React.ReactNode; 
}

export const LoadingWrapper: React.FC<LoadingWrapperProps> = ({ loading, hasError, refresh,  children }) => {
	if (loading) {
		return <p>Chargement ...</p>;
	}

	if (hasError) {
		return (
			<div className="flex flex-col items-center">
				<p>Nous rencontrons un soucis au chargement des elemets</p>
				<button className="py-2 px-4 bg-black rounded text-white" onClick={refresh}>Recharger</button>
			</div>
		);
	}

	// Render children if no loading and no error
	return <>{children}</>;
};
