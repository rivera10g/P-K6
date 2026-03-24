import http from 'k6/http';
import { sleep } from 'k6';
import { BASE_URL } from '../../config/env.js';
import { checkStatus200, checkResponseTime, checkBodyNotEmpty } from '../../helpers/checks.js';

// Prueba de humo para usuarios:
// 1 usuario virtual
// 1 sola iteración
export const options = {
  vus: 1,
  iterations: 1,
  thresholds: {
    // No esperamos fallos HTTP
    http_req_failed: ['rate==0'],

    // Esperamos que la respuesta siga siendo rápida
    http_req_duration: ['p(95)<1000'],
  },
};

export default function () {
  // Hace 1 petición GET al endpoint de usuarios
  const res = http.get(`${BASE_URL}/tbl_usuarios/getTblUsuarios`);

  // Validación de estado
  checkStatus200(res);

  // Validación de tiempo de respuesta
  checkResponseTime(res, 1000);

  // Validación de contenido
  checkBodyNotEmpty(res);

  // Log para revisar rápidamente el resultado
  console.log(`GET /tbl_usuarios/getTblUsuarios -> status ${res.status}, duracion ${res.timings.duration} ms`);

  // Pausa pequeña
  sleep(1);
}