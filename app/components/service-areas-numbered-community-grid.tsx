import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServiceAreasNumberedCommunityGrid() {
  return (
    <section
      id="served-communities"
      aria-labelledby="served-communities-heading"
      className="bg-[var(--color-background)] py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tabular-nums text-[#9a3412]">
            01 &middot; Communities
          </p>
          <h2
            id="served-communities-heading"
            className="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-tight tracking-tight text-[#1a1917]"
          >
            Explore Veterinary Clinic Service Areas
          </h2>
          <p className="mt-4 text-lg font-normal leading-relaxed text-[#1a1917]/80">
            Find your community below. Appointments take place at our Portland
            clinic.
          </p>
        </div>

        <div className="mt-10 border-t border-[#dcd6ca] pt-10">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
