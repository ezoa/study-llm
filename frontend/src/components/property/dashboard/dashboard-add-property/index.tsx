"use client";

import { PropertyFormProvider } from "@/context/PropertyFormContext";
import { Toaster } from "react-hot-toast";
import AddPropertyForm from "./add-property-form";

const AddPropertyPage = () => {
  return (
    <PropertyFormProvider>
      <Toaster position="top-right" />

      <div className="dashboard_content_wrapper">
        <div className="dashboard_content">
          <div className="row">
            <div className="col-12">
              <AddPropertyForm />
            </div>
          </div>
        </div>
      </div>
    </PropertyFormProvider>
  );
};

export default AddPropertyPage;
