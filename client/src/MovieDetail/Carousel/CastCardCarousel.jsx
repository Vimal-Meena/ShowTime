import { CastCrewCard } from "../Card/CastCrewCard";
import { Carousel } from "./Carousel";

export const CastCardCarousel = () => (
  <section className="mt-2">
    <h2 className='text-xl font-semibold mb-2 text-black'>Cast</h2>
    <Carousel>
      {Array(12)
        .fill(0)
        .map((_, i) => (
          <CastCrewCard key={i} />
        ))}
    </Carousel>
  </section>
);
