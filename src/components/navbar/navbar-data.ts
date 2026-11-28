import logo from "@/assets/footer/logo-educosta.png.asset.json";
import { services } from "@/components/servicios/services-data";

export type NavigationItem = {
  id: string;
  label: string;
  href: string;
  children?: Array<{ label: string; href: string }>;
};

export const navigationItems: NavigationItem[] = [
  { id: "inicio", label: "Inicio", href: "#inicio" },
  {
    id: "servicios",
    label: "Servicios",
    href: "#servicios",
    children: services.map((service) => ({
      label: service.title,
      href: `#servicio-${service.number}`,
    })),
  },
  {
    id: "explorar",
    label: "Explorar",
    href: "#libros",
    children: [
      { label: "Catálogo de libros", href: "#libros" },
      { label: "Revistas científicas", href: "#revistas" },
      { label: "Noticias y publicaciones", href: "#noticias" },
    ],
  },
  { id: "sobre-nosotros", label: "Sobre nosotros", href: "/sobre-nosotros" },
  { id: "contacto", label: "Contáctanos", href: "#contacto" },
];

export const navbarData = {
  logo: logo.url,
  logoAlt: "Educosta — Editorial Universitaria de la Costa",
};
