import { ProjectStoryView } from '@/components/case-studies/ProjectStoryView';
import { getProject, projects } from '@/data/projects';
import { pageMeta } from '@/lib/site';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return project
    ? pageMeta({
        title: `${project.title} QA Case Study`,
        description: project.shortDescription,
        path: `/projects/${slug}/`,
        ogImage: project.heroImage,
      })
    : {};
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectStoryView project={project} />;
}
