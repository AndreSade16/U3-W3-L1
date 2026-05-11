// 1) Quali sono i tipi primitivi principali in TypeScript?

type Types = "boolean" | "number" | "string" | "undefined" | "null" | "any";

// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.

const firstName: string = "Andrea";
const age: number = 29;
const amIStudyingTypescript: boolean = true;

// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => { return "Ciao " + name }

const greet = (name: string) => {
  return "Ciao " + name;
};

// 4) Specifica il tipo di ritorno della seguente funzione:
// const sum = (a: number, b: number) => { return a + b }

const sum = (a: number, b: number): number => {
  return a + b;
};

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.

const priceAndIVA = (price: number): number => {
  return (price / 100) * 22 + price;
};

console.log(priceAndIVA(100));

// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.

const stringsConcat = (str1: string, str2: string) => {
  const finalStr: string = str1.concat(str2);
  return finalStr.length;
};

console.log(stringsConcat("ciao", "mondo"));

// 7) Cos'è un Type Union e come si scrive?

console.log(
  "Un type union è un'espressione che consente l'utilizzo di più tipi contemporaneamente",
);
let unionExample: boolean | number;

// 8) Crea una variabile che possa contenere un numero, null o undefined.

let variable: number | null | undefined;

// 9) Crea un tipo per rappresentare i mesi dell'anno usando union di stringhe letterali.

type Months =
  | "January"
  | "February"
  | "March"
  | "April"
  | "May"
  | "June"
  | "July"
  | "August"
  | "September"
  | "October"
  | "November"
  | "December";

// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]

const numbers: number[] = [1, 2, 3];
const numbers2: Array<number> = [1, 2, 3];

// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.

let tuple: [string, string, string, number, number];

// 12) Qual è la differenza tra type e interface?

console.log(
  "La differenza tra type e interface è che l'interface è estensibile e più adatta per definire classi e oggetti, mentre il type, non essendo estensibile, ma più versatile, è più adatto per dichiarazioni di cose che non siano oggetti",
);

// 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".

interface Person {
  firstName: string;
  lastName: string;
  age: number;
}

// 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.

interface User extends Person {
  email: string;
  telephoneNumber?: string;
}

// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.

interface Student {
  firstName: string;
  grade: string;
}
const Students: Student[] = [
  { firstName: "Mario", grade: "A" },
  { firstName: "Luigi", grade: "B" },
];

// 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".

interface Veicolo {
  vehicleType: string;
  hasWheels: boolean;
  maxSpeed: number;
}

interface Auto extends Veicolo {
  brand: string;
  model: string;
}

// 17) Crea un oggetto che implementi l'interfaccia Auto.

const puntoDiAndrea: Auto = {
  vehicleType: "auto",
  hasWheels: true,
  maxSpeed: 250,
  brand: "Fiat",
  model: "Punto",
};

// 18) Cosa sono i Generics in TypeScript?

console.log(
  "Sono argomenti passati ad un'interface che possono parametrizzare i tipi passati ad ogni proprietà a seconda della necessità, rendendo più versatili le interface",
);

// 19) È possibile avere più tipi generici in un'interfaccia?

console.log(
  "E' possibile avere più tipi generici in un'interfaccia, basta usare più argomenti diversi fra loro!",
);

// 20) Crea un'interfaccia generica per una risposta API.
// uso l'API: https://jsonplaceholder.typicode.com/posts

interface ApiResponse<A> {
  data: A;
}

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
