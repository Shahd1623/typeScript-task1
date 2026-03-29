/*
  1- Create an interface User with properties name (string) and age (number).
   it is required not optional 
   required create an object with only the name property.
 */
interface IUser {
    name: string,
    age: number
}
let user1: Partial<IUser> = {
    name: 'shahd',
}
console.log(user1)

/*
2- Create an interface Profile with optional properties username (string) and email (string).
   required create an object with both properties.
 */
interface IProfile {
    username?: string,
    email?: string
}

let profile1: Required<IProfile> = {
    username: 'shahd',
    email: 'name@gmail.com'
}
console.log(profile1)

/*
3- Use Record to create an object where keys are "red", "green", and "blue", and values are their corresponding hex color codes (strings). 
   Test by accessing the red key.
*/

type Colors3 = "red" | "green" | "blue"

interface IColors {
    colorCode: string
}

let color1: Record<Colors3, IColors> = {
    red: { colorCode: "#ff0000" },
    green: { colorCode: "#00ff0d" },
    blue: { colorCode: "#ffffff" }
}
console.log(color1.red.colorCode)
/*
4- Create an interface Person with properties name (string), age (number), and email (string).
   create a new type with only the name and email properties.
   Test by creating an object with these properties.
 */

interface IPerson {
    name: string,
    age: number
    email: string,

}

type TPerson1 = Pick<IPerson, "name" | "email">;

let p1: TPerson1 = {
    name: "shahd",
    email: "name1@gmail.com"
    // age: 22 --> error
}
console.log(p1)

/*
5- Use the same Person interface from the previous question.
   create a new type without the age property.
   Test by creating an object with only name and email.

 */
type TPerson2 = Omit<IPerson,"age">;

let p2: TPerson2 = {
    name: "Ahmed",
    email: "name2@gmail.com"
    // age: 22 --> error
}
console.log(p2)

/*
6- Create a union type Colors = "red" | "green" | "blue" | "yellow".
  create a new type without "yellow".
  Test by assigning a value of the new type.
 */

type Colors6 = "red" | "green" | "blue" | "yellow"
type NewColors6 = Exclude<Colors6, "yellow">;

let c1: NewColors6 = "blue";
let c2: NewColors6 = "red";
let c3: NewColors6 = "green";
// let c4 : NewColors6 = "yellow"; --> error

/*
7- Use the same Colors union type from the previous question.
   create a new type with only "red" and "blue".
   Test by assigning a value of the new type.
 */

type NewColors7 = Extract<Colors6, "red" | "blue">;
let c4: NewColors6 = "red";
let c5: NewColors6 = "blue";


/*
8- Create a union type MaybeString = string | null | undefined.
   create a new type without null or undefined.
   Test by assigning a value of the new type.
 */
type MaybeString = string | null | undefined

type MaybeString2 = Exclude<MaybeString, null | undefined>

let m1: MaybeString2 = "shahd";
// let m2: MaybeString2 = undefined;// error
// let m3: MaybeString2 = null; //error

