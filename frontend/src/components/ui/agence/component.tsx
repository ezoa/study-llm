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
				{item.title}
			</SelectItem>
		);
	});
};

export const onAgenceSelect = (field: any) => (value?: string) => {
	field.onChange(value);
};
