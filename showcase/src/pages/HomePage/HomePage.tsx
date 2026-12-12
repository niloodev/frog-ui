import { Hero } from "../../components/Hero";
import { Mosaic } from "../../components/Mosaic";
import { QuickStart } from "../../components/QuickStart";
import { Screens } from "../../components/Screens";
import { Themes } from "../../components/Themes";

export function HomePage() {
  return (
    <main className="show-home">
      <Hero />
      <Mosaic />
      <Screens />
      <Themes />
      <QuickStart />
    </main>
  );
}
