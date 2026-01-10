export default function AuthorityRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // This is just a pass-through layout for the authority section
  // Each sub-route will handle its own layout
  return <>{children}</>;
}
