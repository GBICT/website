import { useRouteError } from '@remix-run/react';
import { redirect } from '@remix-run/cloudflare';
import { Error } from '~/layouts/error';

// Old addresses from the site template that Google still knows. Send them on
// permanently instead of returning a 404.
const moved = {
  '/articles/modern-styling-in-react': '/articles',
  '/projects/smart-sparrow': '/',
};

export async function loader({ request }) {
  const path = new URL(request.url).pathname.replace(/\/$/, '');
  if (moved[path]) {
    return redirect(moved[path], 301);
  }
  throw new Response(null, { status: 404, statusText: 'Not found' });
}

export const meta = () => {
  return [{ title: 'Pagina niet gevonden | GBICT' }, { name: 'robots', content: 'noindex' }];
};

export function ErrorBoundary() {
  const error = useRouteError();

  return <Error error={error} />;
}
