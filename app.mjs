// app.mjs

import createUser, { User } from "./user.mjs";
import { validateEmail, validateAge, validateName } from "./validator.mjs";


const user1 = createUser("Ali", "ali@example.com", 22);
const user2 = createUser("Hammad", "invalid-email", -5);


const users = [user1, user2];


users.forEach((u) => {
  console.log("\nUser Details:", u.getDetails());

  console.log("Valid Name:", validateName(u.name));
  console.log("Valid Email:", validateEmail(u.email));
  console.log("Valid Age:", validateAge(u.age));
  console.log("Is Adult:", u.isAdult());
});
