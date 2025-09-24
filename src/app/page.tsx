import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold mb-4">🤖 Artificial Intelligence</h1>

      <Image
        src="https://images.unsplash.com/photo-1677442136019-21780ecad995"
        alt="AI Image"
        width={500}
        height={300}
        className="rounded-2xl shadow-lg mb-6"
      />

      <p className="text-lg max-w-2xl text-center leading-relaxed text-gray-300">
        Machine Learning is a branch of Artificial Intelligence that allows
        systems to learn and improve automatically from experience without being
        explicitly programmed.  
        It powers applications like self-driving cars, voice recognition, and
        recommendation systems.
      </p>
    </main>
  );
}
