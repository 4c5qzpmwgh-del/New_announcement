// 后台 Worker：静态页面 + 发布 API
// POST   /api/publish  发布最新公告 (写入 KV)
// DELETE /api/publish  撤下公告
// 需要 Authorization: Bearer <PUBLISH_TOKEN>，PUBLISH_TOKEN 在 Cloudflare 设为 Secret
const MAX_SIZE = 200 * 1024;

const json = (data, status = 200) =>
    new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

async function tokenOk(request, env) {
    if (!env.PUBLISH_TOKEN) return false; // 未设定密钥时一律拒绝
    const given = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    const a = new TextEncoder().encode(given);
    const b = new TextEncoder().encode(env.PUBLISH_TOKEN);
    if (a.byteLength !== b.byteLength) return false;
    return crypto.subtle.timingSafeEqual(a, b);
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (url.pathname !== '/api/publish') return env.ASSETS.fetch(request);

        if (!env.NOTICES) return json({ ok: false, error: '尚未设定 KV 存储，请先用「複製本次公告链接」发给业主' }, 500);
        if (!env.PUBLISH_TOKEN) return json({ ok: false, error: '后台尚未设定 PUBLISH_TOKEN' }, 500);
        if (!(await tokenOk(request, env))) return json({ ok: false, error: '发布密钥错误' }, 401);

        if (request.method === 'POST') {
            const text = await request.text();
            if (text.length > MAX_SIZE) return json({ ok: false, error: '公告内容过大' }, 413);
            let data;
            try { data = JSON.parse(text); } catch (e) { return json({ ok: false, error: '格式错误' }, 400); }
            if (!data || typeof data !== 'object' || !data.mode) return json({ ok: false, error: '格式错误' }, 400);
            data.publishedAt = Date.now();
            await env.NOTICES.put('latest', JSON.stringify(data));
            return json({ ok: true, publishedAt: data.publishedAt });
        }
        if (request.method === 'DELETE') {
            await env.NOTICES.delete('latest');
            return json({ ok: true });
        }
        return json({ ok: false, error: 'Method not allowed' }, 405);
    }
};
