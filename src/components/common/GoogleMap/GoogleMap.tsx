export default function GoogleMap() {
  return (
    <div className="mt-16 overflow-hidden rounded-3xl shadow-lg">
      <iframe
        src="https://www.google.com/maps?q=Київ&output=embed"
        width="100%"
        height="450"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="border-0"
      />
    </div>
  );
}