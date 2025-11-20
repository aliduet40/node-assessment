// validator.mjs


  
  export function validateAge(age) {
    return age >= 0 && age <= 120;
  }
  
  export function validateName(name) {
    return name.trim().length > 0;
  }
  