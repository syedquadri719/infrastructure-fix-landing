export const metadata = {
  title: "Infrastructure Fix Landing",
  description: "Free 5-minute server diagnosis",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
