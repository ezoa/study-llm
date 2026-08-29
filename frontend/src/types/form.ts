export interface FormErrors {
    [key: string]: string;
  }
  
  export interface FormValidator {
    validate: () => boolean;
    errors: FormErrors;
    setErrors: (errors: FormErrors) => void;
  }