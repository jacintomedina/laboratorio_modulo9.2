import { ValidacionClave } from "./modelo";

export const tieneMayusculasYMinusculas = (clave: string): ValidacionClave => {
  if (!/[a-z]/.test(clave) || !/[A-Z]/.test(clave)) {
    return {
      esValida: false,
      error: "La clave debe tener letras mayúsculas y minúsculas.",
    };
  }
  return { esValida: true };
};

export const tieneNumeros = (clave: string): ValidacionClave => {
  if (!/\d/.test(clave)) {
    return {
      esValida: false,
      error: "La clave debe tener números.",
    };
  }
  return { esValida: true };
};

export const tieneCaracteresEspeciales = (clave: string): ValidacionClave => {
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(clave)) {
    return {
      esValida: false,
      error: "La clave debe tener caracteres especiales.",
    };
  }

  return { esValida: true };
};

export const tieneLongitudMinima = (clave: string): ValidacionClave => {
  if (clave.length < 8) {
    return {
      esValida: false,
      error: "La clave debe tener una longitud mínima de 8 caracteres.",
    };
  }

  return { esValida: true };
};

export const tieneNombreUsuario = (
  nombreUsuario: string,
  clave: string
): ValidacionClave => {
  const nombreUsuarioMinusculas = nombreUsuario.toLowerCase();
  const claveMinusculas = clave.toLowerCase();
  if (claveMinusculas.includes(nombreUsuarioMinusculas)) {
    return {
      esValida: false,
      error: "La clave no debe contener el nombre de usuario.",
    };
  }
  return {
    esValida: true,
  };
};

export const tienePalabrasComunes = (
  clave: string,
  commonPasswords: string[]
): ValidacionClave => {
  if (
    commonPasswords.some(
      (password) => clave.toLowerCase() === password.toLowerCase()
    )
  ) {
    return {
      esValida: false,
      error: "La clave no debe ser una palabra común.",
    };
  }
  return { esValida: true };
};
