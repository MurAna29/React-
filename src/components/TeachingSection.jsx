import WayToTeach from "./WayToTeach";
import { data } from "../data";

export default function TeachingSection() {
  return (
    <section>
      <h3></h3>
      <ul>
        {data.map((way) => (
          <WayToTeach key={way.title} {...way} />
        ))}
      </ul>
    </section>
  );
}
