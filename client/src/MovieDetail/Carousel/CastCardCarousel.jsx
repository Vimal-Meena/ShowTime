import { CastCard } from "../Card/CastCard";
import { Carousel } from "./Carousel";

export const CastCardCarousel = ({ cast }) => {
  if (!cast?.length) return null;

  return (
    <section>
      <h2 className='text-xl font-semibold mb-2'>Cast</h2>
      <Carousel>
        {cast.map((member, i) => (
          <CastCard
            key={i}
            name={member.actor}
            role={member.role}
            imageUrl={member.imageUrl}
          />
        ))}
      </Carousel>
    </section>
  );
};
