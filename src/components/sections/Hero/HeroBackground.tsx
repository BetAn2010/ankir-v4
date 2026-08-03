export default function HeroBackground() {
  return (
    <>
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-sky-50 via-white to-cyan-50" />

      <div className="absolute left-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-sky-200/30 blur-3xl" />

      <div className="absolute right-0 top-40 -z-10 h-[450px] w-[450px] rounded-full bg-cyan-200/30 blur-3xl" />

      <div className="absolute bottom-0 left-1/2 -z-10 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-blue-100/40 blur-3xl" />
    </>
  );
}