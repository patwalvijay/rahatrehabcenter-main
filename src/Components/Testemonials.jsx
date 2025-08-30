import React, { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SamplePrevArrow = ({ prevSlide }) => {
  return (
    <button
      aria-label="Previous slide"
      id="keen-slider-previous-desktop"
      onClick={prevSlide}
      className="rounded-full border border-primary-dark p-3 text-primary-red transition hover:bg-primary-red hover:text-white"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="size-5 rtl:rotate-180"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 19.5L8.25 12l7.5-7.5"
        />
      </svg>
    </button>
  );
};
const SampleNextArrow = ({ nextSlide }) => {
  return (
    <button
      aria-label="Next slide"
      onClick={nextSlide}
      id="keen-slider-next-desktop"
      className="rounded-full border border-primary-dark p-3 text-primary-red transition hover:bg-primary-red hover:text-white"
    >
      <svg
        className="size-5 rtl:rotate-180"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9 5l7 7-7 7"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </button>
  );
};

function Testemonials() {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };
  let sliderRef = useRef(null);
  const reviews = [
    {
      service: "Compassionate and Professional Staff",
      name: "Akash Rawat",
      message:
        "The team at SanchitRehab.com is both compassionate and professional. They genuinely care about each patient's well-being and work tirelessly to provide personalized care. Their expertise and empathy make a significant difference in the recovery process ",
    },
    {
      service: " Effective and Holistic Treatments",
      name: "Saddam khan",
      message:
        "The treatment programs at SanchitRehab.com are truly holistic and effective. They offer a wide range of therapies that address both the physical and emotional aspects of addiction. Thanks to their comprehensive approach, I feel stronger and more equipped to maintain my sobriety. ",
    },
    {
      service: "Impeccable Cleanliness",
      name: "Divyanshu Singh Chauhan",
      message:
        "Cleanliness is a top priority at SanchitRehab.com The facilities are spotless and well-maintained, creating a safe and hygienic environment for recovery. This attention to detail greatly enhances the overall experience and ensures a comfortable stay. ",
    },
    {
      service: "services",
      name: "abhishek roy",
      message:
        "I had an exceptional experience at SanchitRehab.com The staff is incredibly supportive and always available to help with any needs. Their dedication to providing the best care possible is evident in every aspect of the center. I highly recommend this rehab center for anyone seeking professional and compassionate care. ",
    },
    {
      service: " Comprehensive and Supportive Services",
      name: "Santosh Mehta",
      message:
        "SanchitRehab.com offers a wide range of services that cater to all aspects of recovery. From medical care to counseling and recreational activities, they have everything covered. The supportive community and structured programs have been instrumental in my journey to sobriety. ",
    },
    {
      service: "hospitality ",
      name: "GreenTalks",
      message:
        "The hospitality at SanchitRehab.com is unmatched. From the moment I arrived, I was treated with kindness and respect. The staff made me feel at home, which was crucial in my recovery journey. The environment is warm and welcoming, making it easier to focus on healing. ",
    },
  ];
  const [current, setCurrent] = useState(0);

  function nextSlide() {
    //setCurrent(current === reviews.length - 1 ? 0 : current + 1);
    sliderRef.slickNext();
  }

  function prevSlide() {
    //setCurrent(current === 0 ? reviews.length - 1 : current - 1);
    sliderRef.slickPrev();
  }
  return (
    <div>
      <section className="bg-gray-200 font-serif">
        <div className="mx-auto max-w-[1340px] px-4 py-12 sm:px-6 lg:me-0 lg:py-16 lg:pe-0 lg:ps-8 xl:py-24">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-center lg:gap-16">
            <div className="max-w-xl text-center ltr:sm:text-left rtl:sm:text-right">
              <h2 className="text-3xl font-bold tracking-tight text-primary-dark sm:text-4xl">
                Don't just take our word for it...
              </h2>

              <p className="mt-4 text-primary-dark">
                Hear directly from our valued clients and let their testimonials
                speak to the exceptional quality of our services.
              </p>

              <div className="hidden lg:mt-4 lg:flex lg:justify-center lg:gap-4">
                <SamplePrevArrow prevSlide={prevSlide} />
                <SampleNextArrow nextSlide={nextSlide} />
              </div>
            </div>

            <div className="md:-mx-6 lg:col-span-2 lg:mx-0 overflow-visible">
              <div className="md:p-4">
                <Slider
                  ref={(slider) => {
                    sliderRef = slider;
                  }}
                  {...settings}
                >
                  {reviews.map((review, index) => (
                    <div key={index} className={"px-4 justify-stretch"}>
                      <blockquote className="flex h-full flex-col justify-between bg-white p-6 shadow-md sm:p-8 lg:p-12">
                        <div>
                          <div className="flex gap-0.5 text-[#fbbc04]">
                            <svg
                              className="h-6 w-6"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>

                            <svg
                              className="h-6 w-6"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>

                            <svg
                              className="h-6 w-6"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>

                            <svg
                              className="h-6 w-6"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>

                            <svg
                              className="h-6 w-6"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          </div>

                          <div className="mt-4">
                            <p className="text-2xl font-bold text-primary-red sm:text-3xl capitalize">
                              {review.service}
                            </p>

                            <p className="mt-4 leading-relaxed text-gray-700">
                              {review.message}
                            </p>
                          </div>
                        </div>

                        <footer className="mt-4 text-sm font-medium text-gray-700 sm:mt-6 capitalize">
                          &mdash; {review.name}
                        </footer>
                      </blockquote>
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-4 lg:hidden">
            <SamplePrevArrow prevSlide={prevSlide} />

            <SampleNextArrow nextSlide={nextSlide} />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Testemonials;
