export default function Logo({ size = "text-2xl" }) {
  return (
    <h1 className={`${size} font-bold text-blue-600`}>
      Blogify
    </h1>
  );
}