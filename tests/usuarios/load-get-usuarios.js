import http from 'k6/http';
import { sleep } from 'k6';
import { BASE_URL } from '../../config/env.js';
import { checkStatus200, checkBodyNotEmpty } from '../../helpers/checks.js';

// Prueba de carga para usuarios:
// 10 usuarios virtuales al mismo tiempo durante 20 segundos
export const options = {
  vus: 10,
  duration: '20s',
  thresholds: {
    // Permitimos menos de 1% de errores
    http_req_failed: ['rate<0.01'],

    // Esperamos que la mayoría de respuestas siga siendo aceptable
    http_req_duration: ['p(95)<1500'],
  },
};

export default function () {
  // Cada VU hace múltiples peticiones GET mientras dure la prueba
  const res = http.get(`${BASE_URL}/tbl_usuarios/getTblUsuarios`);

  // Validamos éxito
  checkStatus200(res);

  // Validamos que traiga contenido
  checkBodyNotEmpty(res);

  // Pausa entre iteraciones
  sleep(1);
}