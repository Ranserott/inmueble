export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  propertyId?: string;
  newsletter?: boolean;
}

export interface ContactFormData extends Omit<ContactForm, 'propertyId'> {
  propertyId?: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  workingHours: {
    weekdays: string;
    saturday: string;
  };
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
