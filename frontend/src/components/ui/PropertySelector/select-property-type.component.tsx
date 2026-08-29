import { SelectItem, SelectLabel } from "@/components/ui/shadcn/select";
import { usePropertyTypesSelector } from "@/hooks/usePropertyTypesSelector";
interface PropertyTypeSelectorProps {}

export const PropertyTypeSelector: React.FC<PropertyTypeSelectorProps> = () => {
    const { propertyTypes, loading, hasError } = usePropertyTypesSelector();

    if (loading) {
		return <SelectLabel>Chargement ...</SelectLabel>;
	}
	if (hasError) {
		return <SelectLabel>Les types de proprieté  n&apos;ont pas chargé, réessayer plus tard</SelectLabel>;
	}
	return propertyTypes.map((item) => {
		return (
			<SelectItem key={item.id} value={item.id}>
				{item.title}
			</SelectItem>
		);
	});
};

export const onPropertyTypeSelect = (field: any) => (value?: string) => {
	field.onChange(value);
};
