import './App.css'
import { Instagram, Linkedin, Github, Twitter } from 'lucide-react'

function App() {
  const bio='Fullstack Developer & Web Hacker focused on building, breaking, and improving the web.'
  const links = [
    {
      color: 'bg-red-300',
      text: 'Instagram',
      link: 'https://www.instagram.com/rizandro_carvalho/',
      icon: <Instagram size={20} />
    },
    {
      color: 'bg-sky-300',
      text: 'Linkedin',
      link: 'https://www.linkedin.com/in/rizandro-carvalho-72724029a/',
      icon: <Linkedin size={20} />
    },
    {
      color: 'bg-pink-300',
      text: 'Github',
      link: 'https://github.com/Rizandrodev/',
      icon: <Github size={20} />
    },
    {
      color: 'bg-blue-300',
      text: 'Twitter / X',
      link: 'https://x.com/Rizandrodev',
      icon: <Twitter size={20} />
    },
  ]

  return (
    <div className='w-full h-screen bg-yellow-300 flex justify-center'>
      <div className='max-w-2xl mx-auto flex flex-col'>
        
        <div className='w-48 mx-auto'>
          <img
            src="src/assets/tue.png"
            className='rounded-full object-cover object-center w-full'
          />
        </div>

        <div className='text-center p-3'>
          <h1 className='text-4xl font-bold'>Rizandro Carvalho</h1>
          <p className='text-lg mt-3'>{bio}</p>
        </div>

        <div className='mt-3 flex flex-col gap-3'>
          {links.map(({ text, color, link, icon }, index) => (
            <a href={link} key={index} target='_blank'>
              <div
                className={`w-80 sm:w-96 mx-auto ${color}
                text-center font-bold py-3 border-2 border-black box-shadow 
                hover:shadow-none transition hover:translate-x-1 hover:translate-y-1
                flex items-center justify-center gap-2`}
              >
                {icon}
                <span>{text}</span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </div>
  )
}

export default App
