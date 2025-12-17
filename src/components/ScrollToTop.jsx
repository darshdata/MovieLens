import React from 'react'

const ScrollToTop = () => {
  return (
    <div className='fixed bottom-6 right-6 z-40'>
        <button type='button' className={`bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 focus:outline-none`} 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
        </button>
    </div>
  )
}

export default ScrollToTop