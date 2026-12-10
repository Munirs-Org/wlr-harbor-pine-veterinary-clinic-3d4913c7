import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function BlogTopicCardGroups() {
  return (
    <section
      id="care-topic-index"
      aria-labelledby="care-topic-index-heading"
      className="bg-background py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Blog</p>
          <h2
            id="care-topic-index-heading"
            className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            Explore Veterinary Clinic Blog
          </h2>
          <p className="mt-3 text-sm font-normal leading-relaxed text-foreground/70">
            Browse topics by pet or type of care.
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>
      </div>
    </section>
  );
}
