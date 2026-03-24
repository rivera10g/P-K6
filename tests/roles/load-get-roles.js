import http from 'k6/http';
import { sleep } from 'k6';
import { BASE_URL } from '../../config/env.js';
import { checkStatus200, checkBodyNotEmpty } from '../../helpers/checks.js';

// Opciones de la prueba de carga.
// vus: 10 = 10 usuarios virtuales concurrentes
// duration: 20s = durante 20 segundos estarán haciendo iteraciones
export const options = {
  vus: 10,
  duration: '20s',
  thresholds: {
    // Permitimos menos de 1% de errores HTTP
    http_req_failed: ['rate<0.01'],

    // Esperamos que el 95% de las respuestas esté abajo de 1500 ms
    http_req_duration: ['p(95)<1500'],
  },
};

export default function () {
  // Cada usuario virtual hará peticiones GET repetidamente
  const res = http.get(`${BASE_URL}/tbl_roles/getTblRoles`);

  // Validamos que la respuesta sea exitosa
  checkStatus200(res);

  // Validamos que la respuesta no venga vacía
  checkBodyNotEmpty(res);

  // Espera 1 segundo antes de volver a intentar.
  // Esto evita bombardear sin pausa.
  sleep(1);
}