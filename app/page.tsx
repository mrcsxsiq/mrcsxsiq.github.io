import { FaLinkedin, FaMedium, FaYoutube, FaXTwitter, FaGithub } from "react-icons/fa6";
import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-8">
      <div className="text-center">
        {/* Profile Image */}
        <div className="relative mx-auto flex justify-center p-5">
          <Image
            src="https://avatars.githubusercontent.com/u/993608"
            alt="Marcos Paulo Farias"
            width={120}
            height={120}
            className="rounded-full object-cover"
          />
        </div>

        {/* Name */}
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Marcos Paulo Farias</h1>

        {/* Title */}
        <p className="text-2xl text-gray-400 font-light pt-2">Software Engineer</p>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-8 pt-8">
          <a
            href="https://x.com/mrcsxsiq"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-200"
            aria-label="X"
          >
            <FaXTwitter size={20} />
          </a>
          <a
            href="https://github.com/mrcsxsiq"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-200"
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://linkedin.com/in/mrcsxsiq"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={20} /> 
          </a>
          <a
            href="https://medium.com/@mrcsxsiq"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-200"
            aria-label="Medium"
          >
            <FaMedium size={20} />
          </a>
          <a
            href="https://youtube.com/@mrcsxsiq"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-200"
            aria-label="YouTube"
          >
            <FaYoutube size={20} />
          </a>
        </div>
      </div>
    </main>
  )
}
