import React from 'react'
import { useState } from 'react'

const Footer = () => {
    const [text, setText] = useState('');

    const addEmail = (e) => {
        e.preventDefault();
        setText('');
        const saved = localStorage.getItem('emails');
        return saved ? JSON.parse(saved).push(text) : [text];
    }

  return (
    <footer className='bg-neutral-900 text-neutral-400 border-t border-neutral-800'>
        <div className='container mx-auto px-4 py-12 '>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <div >
                 <a href="/" className='inline-block mb-6'>
                    <span className='text-white font-bold text-2xl'>MovieLens</span>
                </a>   
                <p className='mb-4 text-sm'>
                    Discover and explore the world of movies with MovieLens. Your ultimate destination for movie enthusiasts.
                    It gives you access to a vast collection of films, reviews, and recommendations.
                    Whether you're in the mood for a classic or a modern masterpiece, MovieLens has got you covered.
                </p> 

                <div className='flex space-x-4'>
                    <a href="#" className='text-neutral-500 hover:text-purple-500 transition-colors'>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-2.723 0-4.928 2.206-4.928 4.928 0 .39.045.765.127 1.124-4. 094-.205-7.725-2.165-10.158-5.144-.424.729-.666 1.577-.666 2.476 0 1.708.87 3.215 2.188 4.099-.807-.026-1.566-.247-2.228-.616v.062c0 2.385 1.693 4.374 3.946 4.827-.413.112-.849.171-1.296.171-.317 0-.626-.03-.928-.086.627 1.956 2.444 3.379 4.6 3.419-1.68 1.318-3.809 2.105-6.102 2.105-.396 0-.787-.023-1.17-.067 2.179 1.397 4.768 2.213 7.557 2.213 9.054 0 14-7.496 14-13.986 0-.21 0-.423-.015-.634.961-.689 1.8-1.56 2.46-2.548l-.047-.02z"/>  
                        </svg>  
                    </a>
                    <a href="#" className='text-neutral-500 hover:text-purple-500 transition-colors'>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.326v21.348c0 .732.593 1.326 1.325 1.326h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.466.099 2.797.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.312h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.594 1.323-1.326v-21.349c0-.733-.593-1.326-1.324-1.326z"/>
                        </svg>  
                    </a>
                    <a href="#" className='text-neutral-500 hover:text-purple-500 transition-colors'>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.35 3.608 1.325.975.975 1.264 2.242 1.325 3.608.058 1.266.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.062 1.366-.35 2.633-1.325 3.608-.975.975-2.242 1.264-3.608 1.325-1.266.058-1.645.069-4.85.069s-3.584-.012-4.85-.07c-1.366-.062-2.633-.35-3.608-1.325-.975-.975-1.264-2.242-1.325-3.608-.058-1.266-.069-1.645-.069-4.85s.012-3.584.07-4.85c.062-1.366.35-2.633 1.325-3.608.975-.975 2.242-1.264 3.608-1.325 1.266-.058 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.013-4.947.072-1.281.059-2.605.34-3.637 1.372-1.032 1.032-1.313 2.356-1.372 3.637-.059 1.28-.072 1.688-.072 4.947s.013 3.667.072 4.947c.059 1.281.34 2.605 1.372 3.637 1.032 1.032 2.356 1.313 3.637 1.372 1.28.059 1.688.072 4.947.072s3.667-.013 4.947-.072c1.281-.059 2.605-.34 3.637-1.372 1.032-1.032 1.313-2.356 1.372-3.637.059-1.28.072-1.688.072-4.947s-.013-3.667-.072-4.947c-.059-1.281-.34-2.605-1.372-3.637-1.032-1.032-2.356-1.313-3.637-1.372-1.28-.059-1.688-.072-4.947-.072z"/>
                            <path d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a3.999 3.999 0 110-7.998 3.999 3.999 0 010 7.998z"/>
                            <circle cx="18.406" cy="5.594" r="1.44"/>
                        </svg>
                    </a>
                </div>
               </div>

               <div>
                    <h3 className='text-white font-semibold mb-4'>Quick Links</h3>
                    <ul>
                        <li className='mb-2'>
                            <a href="#" className='text-neutral-500 hover:text-purple-500 transition-colors'>Home</a>
                        </li>
                        <li className='mb-2'>
                            <a href="#trending" className='text-neutral-500 hover:text-purple-500 transition-colors'>Trending</a>
                        </li>
                        <li className='mb-2'>
                            <a href="#popular" className='text-neutral-500 hover:text-purple-500 transition-colors'>Popular</a>
                        </li>
                        <li className='mb-2'>
                            <a href="#top-rated" className='text-neutral-500 hover:text-purple-500 transition-colors'>Top Rated</a>
                        </li>
                        <li className='mb-2'>
                            <a href="#genres" className='text-neutral-500 hover:text-purple-500 transition-colors'>Browse by Genres</a>
                        </li>
                    </ul>
               </div>
               <div>
                    <h3 className='text-white font-semibold mb-4 text-lg'>Resources</h3>
                    <ul>
                        <li className='mb-2'>
                            <a href="#" className='text-neutral-500 hover:text-purple-500 transition-colors'>About</a>
                        </li>
                        <li className='mb-2'>
                            <a href="#" className='text-neutral-500 hover:text-purple-500 transition-colors'>Contact</a>
                        </li>
                        <li className='mb-2'>
                            <a href="#" className='text-neutral-500 hover:text-purple-500 transition-colors'>Blog</a>
                        </li>
                        <li className='mb-2'>
                            <a href="#" className='text-neutral-500 hover:text-purple-500 transition-colors'>FAQ</a>
                        </li>
                        <li className='mb-2'>
                            <a href="#" className='text-neutral-500 hover:text-purple-500 transition-colors'>Help Center</a>
                        </li>
                    </ul>
               </div>
                <div>
                    <h3 className='text-white font-semibold mb-4 text-lg'>Newsletter</h3>
                    <p className='text-sm mb-4'> Subscribe to our newsletter to get the latest updates and news.</p>
                    <form className='space-y-3'>
                        <div className="relative">
                            <input type="email" placeholder='Enter your email address' className='w-full py-2 px-4 rounded-lg bg-neutral-800 text-white border-neutral-700 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-sm' />
                        </div>
                        <button onClick={() => addEmail(alert("Thanks for subscribing!"))} className="w-full bg-purple-600 hover:bg-purple-700 text-white text-center py-2 px-4 rounded-lg cursor-pointer text-sm transition-all">
                            Subscribe
                        </button>
                    </form>
                </div>
            </div> 
            <div className="border-t border-neutral-800 mt-10 pt-6 flex flex-col md:flex-row justify-between">
                    <p className='text-xs'>&copy; 2025 Darsh Mehta. All rights reserved. <br className='md:hidden'/>
                    <span className='hidden md:inline'>.</span>
                    Powered by{" "}
                    <a href="" className='text-purple-400 hover:text-purple-300'>
                        IMDB API
                    </a>
                    </p>
                    <div className='flex space-x-4 mt-4 md:mt-0 text-xs'>
                        <a href="Privacy Policy" className='hover:text-purple-400 transition-all'>
                            Privacy Policy
                        </a>
                        <a href="Privacy Policy" className='hover:text-purple-400 transition-all'>
                            Terms of Services
                        </a>
                        <a href="Privacy Policy" className='hover:text-purple-400 transition-all'>
                            Cookie Policy
                        </a>
                    </div>
                </div>
        </div>   
    </footer>
  )
}

export default Footer