export default function AdditionalToolsSection() {
  const tools = [
    {
      icon: (
        <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
          <div className="grid grid-cols-2 gap-1">
            <div className="w-3 h-3 bg-white rounded-sm"></div>
            <div className="w-3 h-3 bg-white rounded-sm"></div>
            <div className="w-3 h-3 bg-white rounded-sm"></div>
            <div className="w-3 h-3 bg-white rounded-sm"></div>
          </div>
        </div>
      ),
      title: 'GIF Face Swap',
      description:
        'Create animated GIFs with face swapping technology for dynamic, shareable content.',
      color: 'blue',
    },
    {
      icon: (
        <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
          <svg
            className="w-6 h-6 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      ),
      title: 'Background Remover',
      description:
        'Automatically remove backgrounds from images with AI precision for clean, professional results.',
      color: 'purple',
    },
    {
      icon: (
        <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
          <svg
            className="w-6 h-6 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      ),
      title: 'Headshot Generator',
      description:
        'Generate professional headshots from casual photos using AI enhancement and styling.',
      color: 'green',
    },
    {
      icon: (
        <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
          <svg
            className="w-6 h-6 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      ),
      title: 'Style Transfer',
      description:
        'Apply artistic styles and filters to your images with neural style transfer technology.',
      color: 'orange',
    },
    {
      icon: (
        <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
          <svg
            className="w-6 h-6 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      ),
      title: 'Image Enhancer',
      description:
        'Upscale and enhance image quality with AI-powered super-resolution technology.',
      color: 'red',
    },
    {
      icon: (
        <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center">
          <svg
            className="w-6 h-6 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      ),
      title: 'AI Portrait',
      description:
        'Generate stunning AI portraits in various artistic styles and professional formats.',
      color: 'indigo',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Additional <span className="gradient-text">AI Tools</span>
          </h2>
          <p className="text-xl text-gray-600">
            Explore our complete suite of AI-powered creative tools
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="card p-6 group hover:shadow-xl transition-all duration-300"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {tool.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {tool.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {tool.description}
              </p>
              <button className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
                Learn More →
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-primary flex items-center space-x-2 mx-auto">
            <span>Explore All Tools</span>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
