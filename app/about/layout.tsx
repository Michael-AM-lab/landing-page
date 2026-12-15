import SiteNavigation from "../../components/site-navigation";

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <header className="about-page-header">
        <SiteNavigation />
      </header>
      <main className="about-page-main">{children}</main>
    </>
  );
}
