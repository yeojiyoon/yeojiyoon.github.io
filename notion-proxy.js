// 💾 Pink Diary · Notion 중계 워커 (Cloudflare Workers)
// 노션 API는 브라우저에서 바로 부를 수 없어서(CORS), 이 워커가 대신 전달해 줘요.
// - 위젯이 보낸 API 키(Authorization 헤더)를 그대로 노션에 전달해요. 키를 저장하지 않아요.
// - (선택) 워커 설정 > 변수에 NOTION_TOKEN 비밀값을 넣으면, 위젯 링크에 키를 넣지 않아도 돼요.
// - 노션 DB 읽기 · 체크박스 수정에 필요한 주소만 통과시켜요.

const ALLOW = [
  ['GET', /^\/v1\/databases\/[0-9a-f-]{32,36}$/],
  ['GET', /^\/v1\/data_sources\/[0-9a-f-]{32,36}$/],
  ['POST', /^\/v1\/data_sources\/[0-9a-f-]{32,36}\/query$/],
  ['PATCH', /^\/v1\/pages\/[0-9a-f-]{32,36}$/],
  ['POST', /^\/v1\/search$/],
  ['POST', /^\/v1\/pages$/],
  ['GET', /^\/v1\/pages\/[0-9a-f-]{32,36}$/],
  ['GET', /^\/v1\/blocks\/[0-9a-f-]{32,36}\/children$/],
  ['PATCH', /^\/v1\/blocks\/[0-9a-f-]{32,36}$/],
];

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, Content-Type, Notion-Version',
  'Access-Control-Max-Age': '86400',
};

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(request.url);
    const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
    if (url.pathname === '/' || url.pathname === '/ping') return json(200, { ok: true, name: 'pinkdiary-notion-proxy' });
    if (!ALLOW.some(([m, re]) => m === request.method && re.test(url.pathname))) return json(403, { object: 'error', code: 'proxy_forbidden', message: '이 주소는 중계하지 않아요.' });
    const auth = env.NOTION_TOKEN ? `Bearer ${env.NOTION_TOKEN}` : request.headers.get('Authorization');
    if (!auth) return json(401, { object: 'error', code: 'unauthorized', message: 'API 키가 없어요.' });
    const res = await fetch('https://api.notion.com' + url.pathname + url.search, {
      method: request.method,
      headers: {
        Authorization: auth,
        'Notion-Version': request.headers.get('Notion-Version') || '2025-09-03',
        'Content-Type': 'application/json',
      },
      body: request.method === 'GET' ? undefined : await request.text(),
    });
    return new Response(res.body, { status: res.status, headers: { ...CORS, 'Content-Type': 'application/json' } });
  },
};
