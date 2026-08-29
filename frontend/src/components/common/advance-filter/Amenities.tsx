"use client";

interface AmenityData {
  id: string;
  title: string;
  description: string;
  enable: boolean;
}

interface AmenitiesProps {
  amenitiesList: AmenityData[];
  selectedAmenities: string[];
  onChange: (values: string[]) => void;
}

const Amenities = ({ amenitiesList, selectedAmenities, onChange }: AmenitiesProps) => {
  const handleAmenityChange = (amenityId: string) => {
    const updatedSelection = selectedAmenities.includes(amenityId)
      ? selectedAmenities.filter(id => id !== amenityId)
      : [...selectedAmenities, amenityId];
    onChange(updatedSelection);
  };

  return (
    <div className="col-lg-12">
      <div className="amenities-list">
        <div className="row">
          {amenitiesList.map((amenity) => (
            <div className="col-sm-4" key={amenity.id}>
              <div className="checkbox-style1">
                <label className="custom_checkbox">
                  {amenity.title}
                  <input
                    type="checkbox"
                    checked={selectedAmenities.includes(amenity.id)}
                    onChange={() => handleAmenityChange(amenity.id)}
                  />
                  <span className="checkmark" />
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Amenities;