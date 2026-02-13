'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { ContactFormData } from '@/types';

const SUBJECT_OPTIONS = [
  { value: 'informacion', label: 'Información General' },
  { value: 'venta', label: 'Vender Propiedad' },
  { value: 'arriendo', label: 'Arrendar Propiedad' },
  { value: 'tasacion', label: 'Tasación' },
  { value: 'otro', label: 'Otro' },
];

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    newsletter: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after delay
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        newsletter: false,
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  if (isSubmitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
          <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-green-900 mb-2">¡Mensaje enviado!</h3>
        <p className="text-green-700">Te contactaremos a la brevedad.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <Input
          name="name"
          label="Nombre completo"
          placeholder="Tu nombre"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <Input
          name="email"
          type="email"
          label="Correo electrónico"
          placeholder="tu@ejemplo.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Input
          name="phone"
          type="tel"
          label="Teléfono"
          placeholder="+56 9 1234 5678"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <Select
          name="subject"
          label="Asunto"
          options={SUBJECT_OPTIONS}
          placeholder="Selecciona un asunto"
          value={formData.subject}
          onChange={handleChange}
          required
        />
      </div>

      <Textarea
        name="message"
        label="Mensaje"
        placeholder="¿En qué podemos ayudarte?"
        rows={5}
        value={formData.message}
        onChange={handleChange}
        required
      />

      <div className="flex items-start">
        <input
          type="checkbox"
          id="newsletter"
          name="newsletter"
          checked={formData.newsletter}
          onChange={handleChange}
          className="mt-1 h-4 w-4 rounded border-neutral-300 text-primary focus:ring-2 focus:ring-primary/20"
        />
        <label htmlFor="newsletter" className="ml-3 text-sm text-neutral-600">
          Deseo recibir novedades y propiedades destacadas por correo electrónico.
        </label>
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="w-full sm:w-auto"
      >
        {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
      </Button>
    </form>
  );
}
