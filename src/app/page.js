// app/page.tsx
import Banner from "./components/molecules/Banner";
import Header from "./components/molecules/Header";
import SideBar from "./components/molecules/SideBar";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-zinc-50 font-sans">
      <main className="mx-auto w-full max-w-7xl bg-white">
        <div className="hidden lg:flex">
          <Header />
        </div>
        <div className="md:flex py-2">
          <Banner />
          <SideBar />
        </div>
      </main>
    </div>
  );
}
