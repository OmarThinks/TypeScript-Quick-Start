// var, let and const

// var c: number = 1; //❌: Don't use `var`

const const_1: number = 1;
const_1 = 4; // ❌: `const` variables can't be updated

let let_1: number = 1;
let_1 = 5; // ✅: `let` variables can be updated

// LESSON: Types of variables

let typesOfVariables_1: string = "Hello, world!";
const typesOfVariables_2: number = 1;
const typesOfVariables_3: boolean = true;
const typesOfVariables_4: undefined = undefined;
const typesOfVariables_5: null = null;

// Wrong Type
typesOfVariables_1 = 1; // ❌: It's a string

// LESSON : |
let typesOfVariables_6: string | number = "Hello, world!";
typesOfVariables_6 = 1;

// Lesson: type

type StringOrNumber = string | number;
let e: StringOrNumber = "Hello, world!";
e = 1;

// LESSON: infer

const infer_1 = "Hello, world!";
const infer_2 = 1;
const infer_3 = true;
const infer_4 = undefined;
const infer_5 = null;

// Functions
function add(a: number, b: number): number {
  return a + b;
}

// any

const g: any = 1;

g.hi().bye().why();

// unknown

const k: unknown = 1;

k.hi(); // ❌
