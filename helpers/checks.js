import { check } from 'k6';

// Valida que el status HTTP sea 200
export function checkStatus200(res) {
  return check(res, {
    'status es 200': (r) => r.status === 200,
  });
}

// Valida que la respuesta tarde menos de cierta cantidad de milisegundos
export function checkResponseTime(res, maxMs = 1000) {
  return check(res, {
    [`duracion < ${maxMs} ms`]: (r) => r.timings.duration < maxMs,
  });
}

// Valida que el body no venga vacío
export function checkBodyNotEmpty(res) {
  return check(res, {
    'body no viene vacio': (r) => r.body && r.body.length > 0,
  });
}