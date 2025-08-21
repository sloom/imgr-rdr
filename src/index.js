export default {
  async fetch(request) {
    const path = new URL(request.url).pathname.slice(1);
    if (!path) return new Response("Missing path", { status: 400 });
    return Response.redirect(`https://i.imgur.com/${path}`, 302);
  },
};
