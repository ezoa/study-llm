import { SelectItem, SelectLabel } from "@/components/ui/shadcn/select";
import { IAgency } from "@/types/agency";

interface AgenceListeProps  { 
	agences :IAgency[]; 
	hasError: boolean;
	loading	 : boolean
} 

export const AgenceListe: React.FC<AgenceListeProps> = ( { agences, hasError, loading } ) => {
	
	if (loading) {
		return <SelectLabel>Chargement ...</SelectLabel>;
	}
	if (hasError) {
		return <SelectLabel>Les agences n&apos;ont pas chargé, réessayer plus tard</SelectLabel>;
	}
	return agences.map((item) => {
		return (
			<SelectItem key={item.id} value={item.id as string}>
				<span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
					{item.logo ? (
						<img src={item.logo} alt="logo" style={{ width: 24, height: 24, borderRadius: '50%', objectFit: 'cover', background: '#f3f3f3' }} />
					) : (
						<span style={{ width: 24, height: 24, borderRadius: '50%', background: '#e5e7eb', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#888' }}>
							No logo
						</span>
					)}
					<span>{item.title}</span>
				</span>
			</SelectItem>
		);
	});
};

export const onAgenceSelect = (field: any) => (value?: string) => {
	field.onChange(value);
};
