import { Redirect } from 'expo-router';

export default function Index() {
  // Redirect to login screen by default
  // The auth guard in _layout will handle redirecting authenticated users to tabs
  return <Redirect href="/login" />;
}
