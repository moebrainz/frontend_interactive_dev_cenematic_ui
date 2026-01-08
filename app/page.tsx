import SceneContinent from "./components/scenes/SceneContinent";
import SceneDream from "./components/scenes/SceneDream";
import SceneEnd from "./components/scenes/SceneEnd";
import SceneIntro from "./components/scenes/SceneIntro";
import SceneNations from "./components/scenes/SceneNations";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen mx-auto bg-zinc-50 font-sans dark:bg-black">
      <SceneIntro />
      <SceneContinent />
      <SceneNations />
      <SceneDream />
      <SceneEnd />
    </main>
  );
}
