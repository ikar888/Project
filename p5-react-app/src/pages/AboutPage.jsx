const AboutPage = () => {
  return (
    <div className='max-w-7xl mx-auto py-12 px-6'>
      <div className='text-center mb-8'>
        <h1 className='text-4xl md:text-5xl text-gray-800'>
          About <br />
          <span className='text-lime-500'>Ⓑⓨⓣⓔⓢ & Ⓑⓘⓣⓔⓢ</span>
        </h1>
        <p className='mt-4 text-lg text-gray-900'>
          Turn your pantry into poetry with AI-powered recipes and stories.
        </p>
      </div>

      <div className='max-w-3xl mx-auto space-y-10'>
        <div>
          <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Why We Built This</h2>
          <p className='text-gray-900 leading-relaxed'>
            We know the struggle of figuring out what to cook with what you have.{" "}
            <strong>Bytes & Bites</strong> was born out of a simple idea: what if your pantry could talk back? 
            Using Google Gemini, we generate recipes, cooking instructions, and even whimsical stories or plating tips 
            to make your kitchen experience more fun and inspiring.
          </p>
        </div>

        <div>
          <h2 className='text-2xl font-semibold text-gray-900 mb-4'>What Makes Us Different</h2>
          <ul className='space-y-3 bg-white shadow rounded-lg p-4'>
            <li className='border-b last:border-none py-2'>✨ AI-powered recipe generation tailored to your ingredients</li>
            <li className='border-b last:border-none py-2'>📖 Fun cooking stories and plating suggestions</li>
            <li className='border-b last:border-none py-2'>🧠 Seamless user experience with fast, responsive design</li>
            <li className='py-2'>🌍 Built with love by an aspiring developer at Uplift Code Camp</li>
          </ul>
        </div>

        <div>
          <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Meet the Tech</h2>
          <p className='text-gray-900 leading-relaxed'>
            <strong>Bytes & Bites</strong> is built using React JS and Tailwind. 
            It integrates with the <strong>Google Gemini API</strong> to deliver intelligent, creative responses. 
            We follow Uplift Code Camp's coding standards and commit best practices to ensure clean, maintainable code.
          </p>
        </div>

        <div>
          <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Our Mission</h2>
          <p className='text-gray-900 leading-relaxed'>
            To make cooking more accessible, imaginative, and joyful — one byte and one bite at a time.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AboutPage;