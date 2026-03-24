import http from 'k6/http';
import { sleep } from 'k6';
import { BASE_URL } from '../../config/env.js';
import { checkStatus200, checkResponseTime, checkBodyNotEmpty } from '../../helpers/checks.js';

// Opciones de la prueba de humo.
// vus: 1 = 1 usuario virtual
// iterations: 1 = solo hará 1 ejecución total
export const options = {
  vus: 1,
  iterations: 1,
  thresholds: {
    // Esperamos 0 errores HTTP
    http_req_failed: ['rate==0'],

    // Esperamos que el 95% de las respuestas esté abajo de 1000 ms
    http_req_duration: ['p(95)<1000'],
  },
};

export default function () {
  // Hace 1 petición GET al endpoint de roles
  const res = http.get(`${BASE_URL}/tbl_roles/getTblRoles`);

  // Valida que respondió 200
  checkStatus200(res);

  // Valida que respondió en menos de 1000 ms
  checkResponseTime(res, 1000);

  // Valida que sí vino contenido en la respuesta
  checkBodyNotEmpty(res);

  // Imprime datos útiles en consola
  console.log(`GET /tbl_roles/getTblRoles -> status ${res.status}, duracion ${res.timings.duration} ms`);

  // Espera 1 segundo antes de finalizar la iteración
  sleep(1);
}