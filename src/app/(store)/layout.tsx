import { Header, Footer } from "@/components/layout";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
