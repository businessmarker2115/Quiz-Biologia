import type { IconName } from '../components/Icon'
import type { Question } from '../quiz'
import chemizmZycia from './chemizm-zycia.json'
import komorka from './komorka.json'
import mszakiPaprotniki from './questions.json'
import energiaMetabolizm from './energia-metabolizm.json'
import podzialyKomorkowe from './podzialy-komorkowe.json'
import funkcjonowanieZwierzat from './funkcjonowanie-zwierzat.json'
import ekspresjaGenow from './ekspresja-genow.json'
import genetykaKlasyczna from './genetyka-klasyczna.json'
import bakterieArcheowce from './bakterie-archeowce.json'
import roznorodnoscZwierzat from './roznorodnosc-zwierzat.json'
import wirusy from './wirusy.json'
import biotechnologia from './biotechnologia.json'
import ekologia from './ekologia.json'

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
  Działy odpowiadają podstawie programowej do matury z biologii 2027 (I–XVIII), w tej samej kolejności.

  JAK DODAĆ PYTANIA DO DZIAŁU:
  1. Utwórz plik JSON z pytaniami w src/data (np. chemizm.json) – ten sam format co questions.json.
     ID pytań muszą być unikalne w całej aplikacji (np. prefiks "chem-").
  2. Zaimportuj go u góry tego pliku i wstaw w pole `questions` odpowiedniego działu.
  Dział z pustą listą pytań wyświetla się jako „Wkrótce”.
*/
export const sections: Section[] = [
  {
    slug: 'chemizm-zycia',
    title: 'Chemizm',
    accent: 'życia',
    category: 'Biochemia',
    description: 'Składniki nieorganiczne i organiczne: woda, węglowodany, białka, lipidy, DNA i RNA.',
    intro: 'Przećwicz zadania w stylu maturalnym o składnikach nieorganicznych i organicznych budujących organizmy.',
    icon: 'flask',
    questions: chemizmZycia as Question[],
  },
  {
    slug: 'komorka',
    title: 'Budowa',
    accent: 'komórki',
    category: 'Biologia komórki',
    description: 'Błony i transport, jądro, organelle oraz różnice między typami komórek.',
    intro: 'Przećwicz zadania w stylu maturalnym o budowie komórki: błonach, organellach, transporcie i różnicach między typami komórek.',
    icon: 'cell',
    questions: komorka as Question[],
  },
  {
    slug: 'energia-metabolizm',
    title: 'Energia i',
    accent: 'metabolizm',
    category: 'Biochemia',
    description: 'Enzymy, ATP, fotosynteza, oddychanie komórkowe i fermentacje.',
    intro: 'Zadania maturalne o energii i metabolizmie.',
    icon: 'bolt',
    questions: energiaMetabolizm as Question[],
  },
  {
    slug: 'podzialy-komorkowe',
    title: 'Podziały',
    accent: 'komórkowe',
    category: 'Biologia komórki',
    description: 'Replikacja DNA, cykl komórkowy, mitoza, mejoza i apoptoza.',
    intro: 'Zadania maturalne o podziałach komórkowych.',
    icon: 'split',
    questions: podzialyKomorkowe as Question[],
  },
  {
    slug: 'klasyfikacja',
    title: 'Klasyfikacja',
    accent: 'organizmów',
    category: 'Systematyka',
    description: 'Kladogramy, drzewa filogenetyczne i rangi taksonomiczne.',
    intro: 'Zadania maturalne o zasadach klasyfikacji organizmów.',
    icon: 'tree',
    questions: [],
  },
  {
    slug: 'bakterie-archeowce',
    title: 'Bakterie i',
    accent: 'archeowce',
    category: 'Mikrobiologia',
    description: 'Budowa i życie bakterii, archeowce, choroby bakteryjne oraz znaczenie w przyrodzie.',
    intro: 'Zadania maturalne o bakteriach i archeowcach.',
    icon: 'bacteria',
    questions: bakterieArcheowce as Question[],
  },
  {
    slug: 'grzyby',
    title: 'Grzyby i',
    accent: 'porosty',
    category: 'Różnorodność organizmów',
    description: 'Różnorodność grzybów, porosty, grzybice i znaczenie grzybów.',
    intro: 'Zadania maturalne o grzybach.',
    icon: 'mushroom',
    questions: [],
  },
  {
    slug: 'protisty',
    title: 'Świat',
    accent: 'protistów',
    category: 'Różnorodność organizmów',
    description: 'Formy i czynności życiowe protistów, cykle rozwojowe oraz choroby.',
    intro: 'Zadania maturalne o protistach.',
    icon: 'protist',
    questions: [],
  },
  {
    slug: 'roznorodnosc-roslin',
    title: 'Różnorodność',
    accent: 'roślin',
    category: 'Botanika',
    description: 'Mszaki, paprotniki i rośliny nasienne, tkanki, gospodarka wodna, rozmnażanie i rozwój.',
    intro: 'Przećwicz zadania w stylu maturalnym i sprawdź, jak dobrze znasz świat roślin, zaczynając od mszaków i paprotników.',
    icon: 'leaf',
    questions: mszakiPaprotniki as Question[],
  },
  {
    slug: 'roznorodnosc-zwierzat',
    title: 'Różnorodność',
    accent: 'zwierząt',
    category: 'Zoologia',
    description: 'Symetria ciała, filogeneza i cechy głównych grup zwierząt.',
    intro: 'Zadania maturalne o różnorodności zwierząt.',
    icon: 'paw',
    questions: roznorodnoscZwierzat as Question[],
  },
  {
    slug: 'funkcjonowanie-zwierzat',
    title: 'Funkcjonowanie',
    accent: 'zwierząt',
    category: 'Zoologia i człowiek',
    description: 'Układy narządów człowieka, homeostaza, odporność, hormony, nerwy i rozmnażanie.',
    intro: 'Zadania maturalne o funkcjonowaniu organizmów zwierząt i człowieka.',
    icon: 'heart',
    questions: funkcjonowanieZwierzat as Question[],
  },
  {
    slug: 'wirusy',
    title: 'Świat',
    accent: 'wirusów',
    category: 'Mikrobiologia',
    description: 'Budowa wirusów, cykle infekcyjne, retrowirusy i choroby wirusowe.',
    intro: 'Zadania maturalne o wirusach.',
    icon: 'virus',
    questions: wirusy as Question[],
  },
  {
    slug: 'ekspresja-genow',
    title: 'Ekspresja informacji',
    accent: 'genetycznej',
    category: 'Genetyka',
    description: 'Transkrypcja, translacja, kod genetyczny i regulacja ekspresji genów.',
    intro: 'Zadania maturalne o ekspresji informacji genetycznej.',
    icon: 'dna',
    questions: ekspresjaGenow as Question[],
  },
  {
    slug: 'genetyka-klasyczna',
    title: 'Genetyka',
    accent: 'klasyczna',
    category: 'Genetyka',
    description: 'Krzyżówki, geny sprzężone, rodowody, mutacje i zmienność.',
    intro: 'Zadania maturalne z genetyki klasycznej.',
    icon: 'punnett',
    questions: genetykaKlasyczna as Question[],
  },
  {
    slug: 'biotechnologia',
    title: 'Biotechnologia',
    accent: 'i inżynieria genetyczna',
    category: 'Genetyka',
    description: 'PCR, GMO, klonowanie, komórki macierzyste i terapia genowa.',
    intro: 'Zadania maturalne z biotechnologii i inżynierii genetycznej.',
    icon: 'scissors',
    questions: biotechnologia as Question[],
  },
  {
    slug: 'ewolucja',
    title: 'Ewolucja',
    accent: 'organizmów',
    category: 'Ewolucja',
    description: 'Dobór naturalny, dryf, prawo Hardy’ego–Weinberga, specjacja i ewolucja człowieka.',
    intro: 'Zadania maturalne z ewolucji.',
    icon: 'evolution',
    questions: [],
  },
  {
    slug: 'ekologia',
    title: 'Ekologia i',
    accent: 'ekosystemy',
    category: 'Ekologia',
    description: 'Tolerancja ekologiczna, populacje, zależności w ekosystemie i obieg materii.',
    intro: 'Zadania maturalne z ekologii.',
    icon: 'globe',
    questions: ekologia as Question[],
  },
  {
    slug: 'roznorodnosc-biologiczna',
    title: 'Różnorodność',
    accent: 'biologiczna',
    category: 'Ekologia',
    description: 'Typy różnorodności, jej zagrożenia, formy ochrony przyrody i zrównoważony rozwój.',
    intro: 'Zadania maturalne o różnorodności biologicznej i jej ochronie.',
    icon: 'seed',
    questions: [],
  },
]
