// 业主页 Worker：静态页面 + 读取最新公告
// GET /api/notice -> { notice: {...} | null }
export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (url.pathname === '/api/notice' && request.method === 'GET') {
            const raw = env.NOTICES ? await env.NOTICES.get('latest') : null;
            return new Response(JSON.stringify({ notice: raw ? JSON.parse(raw) : null }), {
                headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
            });
        }
        return env.ASSETS.fetch(request);
    }
};
