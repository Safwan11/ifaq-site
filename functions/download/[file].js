// /download/IFAQ.apk sends the browser to the APK on GitHub's download servers (the "apk"
// release of this repo, refreshed by .github/workflows/apk-release.yml on every deploy):
// fast and resumable on a weak mobile connection. /download/version.json is the static file.
const RELEASE_APK = 'https://github.com/Safwan11/ifaq-site/releases/download/apk/IFAQ.apk';

export async function onRequest({ request, params, env }) {
  const name = params.file;
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
  if (name === 'IFAQ.apk') return new Response(null, { status: 302, headers: { location: RELEASE_APK, 'cache-control': 'public, max-age=60' } });
  if (name === 'version.json') return env.ASSETS.fetch(request);
  return new Response('Not found', { status: 404 });
}
