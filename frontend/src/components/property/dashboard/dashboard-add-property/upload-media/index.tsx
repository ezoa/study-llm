"use client";

import { usePropertyForm } from "@/context/PropertyFormContext";
import { useApi } from "@/lib/api-client";
import Image from "next/image";
import { useRef, useState } from "react";

interface UploadedFile {
  id: string;
  url: string;
  name: string;
}

const UploadMedia = () => {
  const { state, dispatch } = usePropertyForm();
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const api = useApi();

  // Initialiser l'état local avec les valeurs du state global
  const [formData, setFormData] = useState({
    virtualTour: state.virtualTour || "",
  });

  const handleFilesSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...files]);

      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            const newFile = {
              id: Math.random().toString(36),
              url: e.target.result as string,
              name: file.name,
            };

            setUploadedFiles((prev) => {
              const newFiles = [...prev, newFile];
              // Mettre à jour le state global
              dispatch({
                type: "UPDATE_FIELD",
                field: "contents",
                value: newFiles.map((f) => f.url),
              });
              return newFiles;
            });
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => {
      const newFiles = prev.filter((file) => file.id !== id);
      // Mettre à jour le state global
      dispatch({
        type: "UPDATE_FIELD",
        field: "contents",
        value: newFiles.map((f) => f.url),
      });
      return newFiles;
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleVirtualTourChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setFormData((prev) => ({ ...prev, virtualTour: value }));
    // Mettre à jour le state global
    dispatch({
      type: "UPDATE_FIELD",
      field: "virtualTour",
      value,
    });
  };

  return (
    <div className="ps-widget bgc-white bdrs12 p30 overflow-hidden position-relative">
      <div className="row">
        <div className="col-lg-12 mb30">
          <div className="upload-img-grid-wrapper">
            <label className="heading-color ff-heading fw600 mb10 d-block">
              Photos de la propriété
            </label>

            <div
              className="upload-img-grid p30 bdrs12 bg-gray position-relative"
              style={{
                minHeight: "200px",
                border: "2px dashed #ddd",
                backgroundColor: "#f8f9fa",
              }}
              onDrop={(e) => {
                e.preventDefault();
                const files = Array.from(e.dataTransfer.files);
                if (files.length)
                  handleFilesSelect({ target: { files } } as any);
              }}
              onDragOver={(e) => e.preventDefault()}
            >
              <input
                type="file"
                ref={fileInputRef}
                multiple
                accept="image/*"
                className="d-none"
                onChange={handleFilesSelect}
              />

              {uploadedFiles.length === 0 ? (
                <div className="text-center">
                  <i className="fas fa-cloud-upload-alt fa-3x mb20 text-muted"></i>
                  <p className="mb10">Glissez vos images ici ou</p>
                  <button
                    type="button"
                    className="ud-btn btn-thm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Parcourir
                  </button>
                </div>
              ) : (
                <div className="row g-3">
                  {uploadedFiles.map((file) => (
                    <div key={file.id} className="col-sm-6 col-md-4 col-lg-3">
                      <div className="upload-img-item position-relative">
                        <div
                          style={{
                            position: "relative",
                            aspectRatio: "1",
                            width: "100%",
                            height: "100%",
                          }}
                        >
                          <Image
                            src={file.url}
                            alt={file.name}
                            fill
                            className="object-fit-cover bdrs12"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            priority={false}
                            quality={75}
                          />
                        </div>
                        <button
                          type="button"
                          className="btn-close position-absolute top-0 end-0 m-2"
                          onClick={() => removeFile(file.id)}
                        ></button>
                      </div>
                    </div>
                  ))}
                  <div className="col-sm-6 col-md-4 col-lg-3">
                    <button
                      type="button"
                      className="upload-img-add-more d-flex align-items-center justify-content-center w-100 h-100 bdrs12"
                      style={{
                        border: "2px dashed #ddd",
                        minHeight: "100px",
                      }}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <i className="fas fa-plus fa-2x text-muted"></i>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-12">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Lien de la visite virtuelle
            </label>
            <input
              type="url"
              className="form-control"
              placeholder="https://"
              value={formData.virtualTour}
              onChange={handleVirtualTourChange}
            />
            <small className="text-muted">
              Collez le lien de votre visite virtuelle (Matterport, YouTube,
              etc.)
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadMedia;
