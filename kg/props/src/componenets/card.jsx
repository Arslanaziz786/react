import Props from "./Props";

let Card = ({ name, quali, p }) => {
  return (
    <>
    <figure className="md:flex bg-slate-100 rounded-2xl p-8 md:p-8 dark:bg-slate-800 md:items-center md:space-x-6 m-10">
      <img
        className="w-24 h-24 md:w-32 md:h-32 rounded-full mx-auto md:mx-0"
        src="https://images.squarespace-cdn.com/content/v1/58bfb8c059cc68cc36914ea9/1523253739970-MDX4J7NGB4PLQKRBI8EV/sarah-dayan.jpg"
        alt="img"
      />
      <div className="pt-6 md:pt-0 text-center md:text-left space-y-4">
        <p className="text-lg font-medium">
          “Tailwind CSS is the only framework that I've seen scale on large teams. It’s easy to customize, adapts to any design, and the build size is tiny.”
        </p>
        <figcaption className="font-medium">
          <div className="text-sky-500 dark:text-sky-400">{name}</div>
          <div className="text-slate-700 dark:text-slate-500">{quali}</div>
        </figcaption>
        {p && (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Additional Info: {p}
          </p>
        )}
      </div>
    </figure>
    
    </>
  );
};

export default Card;
