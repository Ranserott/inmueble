import { Facebook, Instagram, Linkedin, Link as LinkIcon } from 'lucide-react';

const socialLinks = [
  { name: 'Facebook', href: '#', icon: Facebook, color: 'bg-blue-600' },
  { name: 'Instagram', href: '#', icon: Instagram, color: 'bg-gradient-to-br from-purple-600 to-pink-500' },
  { name: 'LinkedIn', href: '#', icon: Linkedin, color: 'bg-blue-700' },
  { name: 'Sitio Web', href: '/', icon: LinkIcon, color: 'bg-primary' },
];

export function SocialLinks() {
  return (
    <div>
      <h3 className="text-lg font-semibold text-neutral-900 mb-4">Síguenos</h3>
      <div className="flex flex-wrap gap-3">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.href}
            className={`
              inline-flex items-center justify-center w-12 h-12 rounded-xl
              ${social.color} text-white
              hover:shadow-lg hover:-translate-y-1
              transition-all duration-300
            `}
            aria-label={social.name}
            target={social.href.startsWith('http') ? '_blank' : undefined}
            rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
          >
            <social.icon className="h-5 w-5" />
          </a>
        ))}
      </div>
    </div>
  );
}
