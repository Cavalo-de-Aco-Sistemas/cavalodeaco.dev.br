import { Project } from './projects';

interface LogoImageProps {
  project: Project;
  className?: string;
}

export function LogoImage({ project: { name, logo }, className }: LogoImageProps) {
  return <img {...logo} alt={`Logo do ${name}`} loading="lazy" className={className} />;
}
