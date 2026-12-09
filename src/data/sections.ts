import type { IconName } from '../components/Icon'
import type { Question } from '../quiz'
import mszakiPaprotniki from './questions.json'

export type Section = {
  slug: string
  title: string
  accent: string
  category: string
  description: string
  intro: string
  icon: IconName
  questions: Question[]
}

/*
  JAK DODAĆ NOWY DZIAŁ:
  1. Utwórz plik JSON z pytaniami w src/data (np. genetyka.json) – ten sam format co questions.json.
     ID pytań muszą być unikalne w całej aplikacji (np. prefiks "gen-").
  2. Zaimportuj go u góry tego pliku i wstaw w pole `questions` odpowiedniego działu.
  Dział z pustą listą pytań wyświetla się jako „Wkrótce”.
*/
export const sections: Section[] = [
  {
    slug: 'mszaki-paprotniki',
    title: 'Mszaki i',
    accent: 'paprotniki',
    category: 'Botanika',
    description: 'Przemiana pokoleń, gametofit i sporofit, zarodniki oraz budowa mchów i paproci.',
    intro: 'Przećwicz zadania w stylu maturalnym i sprawdź, jak dobrze znasz świat mszaków i paprotników.',
    icon: 'leaf',
    questions: mszakiPaprotniki as Question[],
  },
  {
    slug: 'rosliny-nasienne',
    title: 'Rośliny',
    accent: 'nasienne',
    category: 'Botanika',
    description: 'Nagozalążkowe i okrytozalążkowe, budowa kwiatu, zapylenie i nasiona.',
    intro: 'Zadania maturalne o roślinach nasiennych.',
    icon: 'seed',
    questions: [],
  },
  {
    slug: 'komorka',
    title: 'Komórka i',
    accent: 'metabolizm',
    category: 'Biologia komórki',
    description: 'Organelle, błony, fotosynteza, oddychanie komórkowe i enzymy.',
    intro: 'Zadania maturalne o budowie i funkcjonowaniu komórki.',
    icon: 'cell',
    questions: [],
  },
  {
    slug: 'genetyka',
    title: 'Genetyka i',
    accent: 'dziedziczenie',
    category: 'Genetyka',
    description: 'DNA, ekspresja genów, krzyżówki i dziedziczenie cech.',
    intro: 'Zadania maturalne z genetyki.',
    icon: 'dna',
    questions: [],
  },
  {
    slug: 'ekologia',
    title: 'Ekologia i',
    accent: 'środowisko',
    category: 'Ekologia',
    description: 'Ekosystemy, zależności między organizmami i obieg materii.',
    intro: 'Zadania maturalne z ekologii.',
    icon: 'globe',
    questions: [],
  },
  {
    slug: 'fizjologia',
    title: 'Fizjologia',
    accent: 'człowieka',
    category: 'Anatomia i fizjologia',
    description: 'Układy narządów, homeostaza, hormony i odporność.',
    intro: 'Zadania maturalne z fizjologii człowieka.',
    icon: 'heart',
    questions: [],
  },
]
