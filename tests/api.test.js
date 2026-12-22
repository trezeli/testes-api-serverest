const { test, before } = require('node:test');
const assert = require('node:assert');

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const id = Date.now();
let admin, comum;

async function post(rota, corpo, token) {
  const headers = { 'content-type': 'application/json' };
  if (token) headers.authorization = token;
  const r = await fetch(BASE + rota, { method: 'POST', headers, body: JSON.stringify(corpo) });
  return { status: r.status, body: await r.json() };
}

const usuario = (nome, administrador) => ({
  nome, email: `${nome}${id}@qa.com`, password: 'senha123', administrador,
});

async function criarELogar(nome, administrador) {
  const u = usuario(nome, administrador);
  await post('/usuarios', u);
  const r = await post('/login', { email: u.email, password: u.password });
  return r.body.authorization;
}

const produto = (extra) => ({
  nome: `p${Math.random()}`, preco: 10, descricao: 'teste', quantidade: 1, ...extra,
});

before(async () => {
  admin = await criarELogar('admin', 'true');
  comum = await criarELogar('comum', 'false');
});

test('CT01 cadastra usuário válido', async () => {
  const r = await post('/usuarios', usuario('novo', 'false'));
  assert.strictEqual(r.status, 201);
});

test('CT02 recusa e-mail repetido', async () => {
  const u = usuario('repetido', 'false');
  await post('/usuarios', u);
  const r = await post('/usuarios', u);
  assert.strictEqual(r.status, 400);
});

test('CT03 recusa login com senha errada', async () => {
  const r = await post('/login', { email: `admin${id}@qa.com`, password: 'errada' });
  assert.strictEqual(r.status, 401);
});

test('CT04 recusa produto sem token', async () => {
  const r = await post('/produtos', produto());
  assert.strictEqual(r.status, 401);
});

test('CT05 recusa produto de usuário comum', async () => {
  const r = await post('/produtos', produto(), comum);
  assert.strictEqual(r.status, 403);
});

// Partição de equivalência e valor-limite
const casos = [
  ['CT06', { preco: -1 }, 400],
  ['CT07', { preco: 0 }, 400],
  ['CT08', { preco: 1 }, 201],
  ['CT09', { preco: 1.5 }, 400],
  ['CT10', { quantidade: -1 }, 400],
  ['CT11', { quantidade: 0 }, 201],
];

for (const [ct, dados, esperado] of casos) {
  test(`${ct} produto com ${JSON.stringify(dados)} retorna ${esperado}`, async () => {
    const r = await post('/produtos', produto(dados), admin);
    assert.strictEqual(r.status, esperado);
  });
}
