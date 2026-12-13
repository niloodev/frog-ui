import { Hero } from "../../components/Hero";
import { Mosaic } from "../../components/Mosaic";
import { Questions } from "../../components/Questions";
import { QuickStart } from "../../components/QuickStart";
import { Screens } from "../../components/Screens";
import { Themes } from "../../components/Themes";

export function HomePage() {
  return (
    <div className="show-home">
      <Hero />
      <Mosaic />
      <Screens />
      <Themes />
      <QuickStart />
      <Questions />
    </div>
  );
}
