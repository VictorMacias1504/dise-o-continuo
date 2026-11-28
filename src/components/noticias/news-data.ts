import researchers from "@/assets/noticias/cuc-investigadores.jpg.asset.json";
import { books } from "@/components/libros/books-data";
import { journals } from "@/components/revistas/journals-data";

export type NewsItem = {
  id: string;
  category: string;
  kind: "research" | "book" | "journal";
  title: string;
  description: string;
  date: string;
  source: string;
  image: string;
  imageAlt: string;
  href: string;
};

// Existing catalog publications temporarily fill the eight unprovided news slots.
export const newsItems: NewsItem[] = [
  {
    id: "cuc-top-scientists",
    category: "Investigación",
    kind: "research",
    title: "Ocho investigadores CUC entre los científicos más citados del mundo",
    description: "El World’s Top 2% Scientists reconoce a ocho investigadores de la Universidad de la Costa por su impacto científico internacional.",
    date: "9 nov 2026",
    source: "Universidad de la Costa",
    image: researchers.url,
    imageAlt: "Anuncio de EDUCOSTA: ocho investigadores CUC entre el top 2% de los científicos más citados del mundo",
    href: "https://www.instagram.com/p/DfiGooPnVOB/?img_index=1",
  },
  ...journals.slice(0, 4).map((journal, i): NewsItem => ({
    id: `journal-${i}`,
    category: "Revistas científicas",
    kind: "journal",
    title: journal.title,
    description: journal.description,
    date: "Selección editorial",
    source: "Revistas EDUCOSTA",
    image: journal.cover,
    imageAlt: `Portada de ${journal.title}`,
    href: journal.href,
  })),
  ...books.slice(0, 4).map((book): NewsItem => ({
    id: `book-${book.id}`,
    category: "Publicaciones",
    kind: "book",
    title: book.title,
    description: `Una obra de ${book.author}, disponible en el repositorio de la Universidad de la Costa.`,
    date: book.year,
    source: "Editorial EDUCOSTA",
    image: book.cover,
    imageAlt: `Portada de ${book.title}`,
    href: book.href,
  })),
];