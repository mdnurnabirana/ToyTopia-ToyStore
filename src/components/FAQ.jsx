import React, { useState } from "react";
import { RiArrowDropDownLine, RiArrowDropUpLine } from "react-icons/ri";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Do your toys meet safety regulations and are they safe?",
      answer:
        "Yes, our first priority is making sure our toys are safe. To provide our clients toys that are safe for kids to play with, we are dedicated to meeting and surpassing all safety requirements and standards. Throughout the manufacturing process, our toys are subjected to stringent quality control standards and rigorous testing.",
    },
    {
      question: "Do you provide shipping to other countries?",
      answer:
        "Since our clients come from all over the world, we are aware of this and work hard to ensure that everyone can use our products. We provide worldwide shipping choices whether you live in a neighboring nation or on a different continent.",
    },
    {
      question:
        "Can I get alerts regarding the launching of new toys or promotions?",
      answer:
        "Registering for our newsletter or making an account on our website will allow you to receive notifications when new products or promotions are released. You may get frequent updates about exciting new product launches, special promotions, and unique offers delivered straight to your inbox by subscribing to our newsletter.",
    },
    {
      question: "Do large purchases qualify for any discounts?",
      answer:
        "Yes, discounts can be available for large purchases! We appreciate our clients who buy in bulk or in large quantities, and we frequently provide them discounts or exclusive prices. The amount of the overall order, the number of things bought, and any ongoing deals or promotions can all affect these discounts.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-11/12 mx-auto mt-20 p-5">
      <h1 className="text-center font-bold text-4xl sm:text-5xl mb-10 text-primary">
        Frequently Asked Questions
      </h1>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b-2 border-gray-100 py-3 transition-all duration-300"
          >
            {/* Question */}
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <h2 className="font-semibold text-lg sm:text-xl text-primary">
                {faq.question}
              </h2>
              {openIndex === index ? (
                <RiArrowDropUpLine size={36} className="text-primary" />
              ) : (
                <RiArrowDropDownLine size={36} className="text-primary" />
              )}
            </div>

            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                openIndex === index
                  ? "max-h-40 opacity-100 mt-3"
                  : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-secondary text-base leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;