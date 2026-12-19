import { RoughBox } from '../../../components/ui/RoughBox'

interface FeaturedProjectsSkeletonCardProps {
  index: number
}

export function FeaturedProjectsSkeletonCard({ index }: FeaturedProjectsSkeletonCardProps) {
  return (
    <RoughBox
      id={`featured-projects-skeleton-${index}`}
      className="h-full w-full"
      contentClassName="flex h-full flex-col gap-3 p-4"
    >
      <div className="bg-grid aspect-[1200/630] w-full animate-pulse" />
      <div className="bg-grid h-6 w-2/3 animate-pulse" />
      <div className="bg-grid h-4 w-full animate-pulse" />
    </RoughBox>
  )
}
