'use client';

import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Is SwapAI really free to use?',
      answer:
        'Yes! SwapAI offers a completely free tier that allows you to create face swaps without any cost. We also offer premium plans with additional features and higher processing limits for power users.',
    },
    {
      question: 'How does the face swapping technology work?',
      answer:
        'Our AI uses advanced deep learning models trained on millions of images to detect facial features, understand lighting and expressions, and seamlessly blend faces while maintaining natural appearance and quality.',
    },
    {
      question: 'What image formats are supported?',
      answer:
        'We support all major image formats including JPEG, PNG, WebP, and GIF. For best results, we recommend using high-quality images with clear, well-lit faces.',
    },
    {
      question: 'Is my data safe and private?',
      answer:
        'Absolutely! We take privacy seriously. Your images are processed securely and automatically deleted after processing. We never store, share, or use your images for any other purpose.',
    },
    {
      question: 'How long does it take to process a face swap?',
      answer:
        "Most face swaps are processed in under 10 seconds thanks to our optimized AI algorithms. Complex images or batch processing may take slightly longer, but you'll always see a progress indicator.",
    },
    {
      question: 'Can I use SwapAI on mobile devices?',
      answer:
        'Yes! SwapAI is fully responsive and works perfectly on mobile devices, tablets, and desktops. No app download required - just visit our website in your mobile browser.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about SwapAI
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-medium text-gray-900">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
