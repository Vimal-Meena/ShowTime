import { CrewCard } from "../Card/CrewCard";
import { Carousel } from "./Carousel";

export const CrewCardCarousel = ({ crew }) => {
  if (!crew?.length) return null;

  return (
    <section>
      <h2 className='text-xl font-semibold mb-2'>Crew</h2>
      <Carousel>
        {crew.map((member, i) => (
          <CrewCard
            key={i}
            name={member.name}
            role={member.role}
            imageUrl={member.imageUrl}
          />
        ))}
      </Carousel>
    </section>
  );
};
