import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-amber-100">
      <section className="grid grid-cols-2 h-[90vh]">
        <div className="flex flex-col  gap-4 items-center justify-center ">
          <p className="text-5xl font-bold">
            The best URL Shortner
          </p>
          <p className="text-2xl px-35 text-center">
            We are the Most StraightForward url Shortner.
            We dont ask for Login.
          </p>
           <div className='flex gap-3'>
                    <Link href="/shorten"><button className='bg-amber-700 rounded-lg
                    shadow-lg p-3 py-1 font-bold text-white '>Try Now</button></Link>
                    <Link href="/github"> <button className='bg-amber-700 rounded-lg shadow-lg p-3 py-1 font-bold text-white
                    '>Git Hub</button></Link>
                </div>
        </div>
        <div className="flex justify-start relative">
           <Image className="mix-blend-darken" alt="an Image of a vector" src={"/vector.jpg"} fill={true} />

        </div>

      </section>
    </main>
  );
}
