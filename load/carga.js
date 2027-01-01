import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 20 },
    { duration: '30s', target: 20 },
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<300'],
    checks: ['rate>0.99'],
  },
};

const base = 'http://localhost:3000';
const params = { headers: { 'Content-Type': 'application/json' } };

export default function () {
  const alta = http.post(`${base}/tasks`, JSON.stringify({ title: 'carga' }), params);
  check(alta, { 'creada (201)': (r) => r.status === 201 });
  const url = `${base}/tasks/${alta.json('id')}`;
  check(http.get(url, { tags: { name: 'tarea' } }), { 'leída (200)': (r) => r.status === 200 });
  check(http.del(url, null, { tags: { name: 'tarea' } }), { 'borrada (204)': (r) => r.status === 204 });
  sleep(1);
}
