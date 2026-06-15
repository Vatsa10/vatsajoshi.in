import type { Project } from "@/lib/data";
import * as Icons from "@phosphor-icons/react/dist/ssr";

function getIcon(name: string) {
  const size = 18;
  const weight = "fill" as const;
  const map: Record<string, React.ReactNode> = {
    Brain: <Icons.Brain size={size} weight={weight} />,
    Graph: <Icons.Graph size={size} weight={weight} />,
    MagnifyingGlass: <Icons.MagnifyingGlass size={size} weight={weight} />,
    Sliders: <Icons.Sliders size={size} weight={weight} />,
    Cube: <Icons.Cube size={size} weight={weight} />,
    Gear: <Icons.Gear size={size} weight={weight} />,
    Lightning: <Icons.Lightning size={size} weight={weight} />,
    TreeStructure: <Icons.TreeStructure size={size} weight={weight} />,
    FileText: <Icons.FileText size={size} weight={weight} />,
    Stack: <Icons.Stack size={size} weight={weight} />,
    Eye: <Icons.Eye size={size} weight={weight} />,
    Terminal: <Icons.Terminal size={size} weight={weight} />,
    ShareNetwork: <Icons.ShareNetwork size={size} weight={weight} />,
    Translate: <Icons.Translate size={size} weight={weight} />,
    ChatCenteredText: <Icons.ChatCenteredText size={size} weight={weight} />,
    ChartLineUp: <Icons.ChartLineUp size={size} weight={weight} />,
    Microphone: <Icons.Microphone size={size} weight={weight} />,
    Cpu: <Icons.Cpu size={size} weight={weight} />,
    Headset: <Icons.Headset size={size} weight={weight} />,
    Envelope: <Icons.Envelope size={size} weight={weight} />,
  };
  return map[name] ?? <Icons.Circle size={size} weight={weight} />;
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener"
      className="project-card no-line group"
    >
      <div className="project-card-icon">
        {getIcon(project.icon)}
      </div>
      <div className="project-card-cat">{project.cat}</div>
      <h3 className="project-card-title">{project.title}</h3>
      <p className="project-card-desc">{project.desc}</p>
      <div className="project-card-chips">
        {project.chips.map((c) => (
          <span key={c} className="chip">{c}</span>
        ))}
      </div>
      <span className="project-card-link">
        [ VIEW ON GITHUB ]
      </span>
    </a>
  );
}
