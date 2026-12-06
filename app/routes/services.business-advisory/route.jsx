import { redirect } from '@remix-run/cloudflare';

// The advice page became a standalone landing page for the ads.
export const loader = () => redirect('/advies', 301);
