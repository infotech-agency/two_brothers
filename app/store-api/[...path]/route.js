// const allowed = {
//   // GET: /^(categories(?:\/[a-f\d]{24})?|products(?:\/[\w-]{1,250})?|cart|auth\/me)$/i,
//   GET: /^(categories(?:\/[a-f\d]{24})?|products(?:\/[\w-]{1,250})?|cart|auth\/me|orders\/mine)$/i,
//   POST: /^(cart\/(add|merge)|auth\/google|orders\/checkout|payments\/verify)$/,
//   PUT: /^cart\/update$/,
//   DELETE: /^cart\/(clear|remove\/[a-f\d]{24})$/i
// };

// async function forward(request, context) {
//   const { path } = await context.params;
//   const target = path.join('/');
//   if (!allowed[request.method]?.test(target)) {
//     return Response.json({ success: false, message: 'Unknown storefront endpoint' }, { status: 404 });
//   }
//   const origin = request.headers.get('origin');
//   if (request.method !== 'GET' && origin && origin !== request.nextUrl.origin) {
//     return Response.json({ success: false, message: 'Origin is not allowed' }, { status: 403 });
//   }
//   const backend = (process.env.BACKEND_URL || 'http://localhost:4000').replace(/\/+$/, '');
//   const headers = new Headers();
//   for (const name of ['authorization', 'x-guest-id', 'content-type']) {
//     const value = request.headers.get(name);
//     if (value) headers.set(name, value);
//   }
//   try {
//     const body = request.method === 'GET' ? undefined : await request.text();
//     if (body?.length > 128000) return Response.json({ success: false, message: 'Request is too large' }, { status: 413 });
//     const response = await fetch(backend + '/api/' + target + request.nextUrl.search, {
//       method: request.method, headers, body: body || undefined, cache: 'no-store',
//       redirect: 'error', signal: AbortSignal.timeout(15000)
//     });
//     const payload = await response.json();
//     return Response.json(payload, { status: response.status, headers: { 'Cache-Control': 'no-store' } });
//   } catch {
//     return Response.json({ success: false, message: 'Unable to reach the store backend. Try again shortly.' }, { status: 502 });
//   }
// }

// export { forward as GET, forward as POST, forward as PUT, forward as DELETE };


const allowed = {
  GET: /^(categories(?:\/[a-f\d]{24})?|products(?:\/[\w-]{1,250})?|cart|auth\/me|orders\/mine)$/i,
  POST: /^(cart\/(add|merge)|auth\/google|orders\/checkout|payments\/verify)$/,
  PUT: /^cart\/update$/,
  DELETE: /^cart\/(clear|remove\/[a-f\d]{24})$/i
};

async function forward(request, context) {
  const { path } = await context.params;
  const target = path.join('/');

  if (!allowed[request.method]?.test(target)) {
    return Response.json(
      { success: false, message: 'Unknown storefront endpoint' },
      { status: 404 }
    );
  }

  // const origin = request.headers.get('origin');
  // const allowedOrigin =
  //   process.env.STOREFRONT_ORIGIN?.trim().replace(/\/+$/, '') ||
  //   request.nextUrl.origin;

  // if (request.method !== 'GET' && origin && origin !== allowedOrigin) {
  //   return Response.json(
  //     { success: false, message: 'Origin is not allowed' },
  //     { status: 403 }
  //   );
  // }

  const requestOrigin = request.headers.get('origin');

const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'https://2brotherkitchensolution.com',
  'https://www.2brotherkitchensolution.com',
];

if (
  request.method !== 'GET' &&
  requestOrigin &&
  !allowedOrigins.includes(requestOrigin)
) {
  return Response.json(
    { success: false, message: 'Origin is not allowed' },
    { status: 403 }
  );
}

  const backend = (process.env.BACKEND_URL || 'http://localhost:4000')
    .replace(/\/+$/, '');

  const headers = new Headers();
  for (const name of ['authorization', 'x-guest-id', 'content-type']) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  try {
    const body = request.method === 'GET' ? undefined : await request.text();

    if (body?.length > 128000) {
      return Response.json(
        { success: false, message: 'Request is too large' },
        { status: 413 }
      );
    }

    const response = await fetch(backend + '/api/' + target + request.nextUrl.search, {
      method: request.method,
      headers,
      body: body || undefined,
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(15000)
    });

    const payload = await response.json();
    return Response.json(payload, {
      status: response.status,
      headers: { 'Cache-Control': 'no-store' }
    });
  } catch {
    return Response.json(
      { success: false, message: 'Unable to reach the store backend. Try again shortly.' },
      { status: 502 }
    );
  }
}

export { forward as GET, forward as POST, forward as PUT, forward as DELETE };