import { redirect } from 'next/navigation';

export default function Home({ params: { locale } }: { params: { locale: string } }) {
  // The root page now handles the redirect, so this page is no longer needed to redirect.
  // We can redirect to the shop page from here as a fallback.
  redirect(`/${locale}/shop`);
}
