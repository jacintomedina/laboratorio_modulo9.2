import { ValidacionClave } from "./modelo";
import {
  tieneMayusculasYMinusculas,
  tieneCaracteresEspeciales,
  tieneLongitudMinima,
  tieneNombreUsuario,
  tieneNumeros,
  tienePalabrasComunes,
} from "./motor";

const validarClave = (
  nombreUsuario: string,
  clave: string,
  commonPasswords: string[]
): ValidacionClave => {
  let resultado: ValidacionClave;

  resultado = tienePalabrasComunes(clave, commonPasswords);
  if (!resultado.esValida) return resultado;

  resultado = tieneLongitudMinima(clave);
  if (!resultado.esValida) return resultado;

  resultado = tieneMayusculasYMinusculas(clave);
  if (!resultado.esValida) return resultado;

  resultado = tieneNumeros(clave);
  if (!resultado.esValida) return resultado;

  resultado = tieneCaracteresEspeciales(clave);
  if (!resultado.esValida) return resultado;

  resultado = tieneNombreUsuario(nombreUsuario, clave);
  if (!resultado.esValida) return resultado;

  return { esValida: true };
};

console.log(validarClave("usuarioEjemplo", "ClaveUsuario1!", []));
