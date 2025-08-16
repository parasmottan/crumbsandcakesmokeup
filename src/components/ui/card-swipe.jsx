import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { useNavigate } from "react-router-dom" // <-- yeh use kar
import "swiper/css/effect-cards"
import { EffectCards } from "swiper/modules"
import "swiper/css"
import "swiper/css/effect-coverflow"
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Badge } from "@/components/ui/badge"

export const CardSwipe = ({
  images,
  autoplayDelay = 1500,
  slideShadows = false,
}) => {
  const navigate = useNavigate() // <-- hook lagaya

  const css = `
    .swiper {
      width: 50%;
      padding-bottom: 50px;
    }
    .swiper-slide {
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 18px;
      font-size: 22px;
      font-weight: bold;
      color: #fff;
    }
    .swiper-slide img {
      display: block;
      width: 100%;
    }
  `

  return (
    <section className="w-ace-y-4">
      <style>{css}</style>
      <div className="md:mx-auto md:w-full max-w-[170vw] w-[200vw] -ml-42 mt-10 md:max-w-4xl rounded-[24px] md:-ml-21 md:mt-4 md:p-2">
        <div className="flex w-full items-center justify-center gap-4">
          <div className="w-full">
            <Swiper
              autoplay={{
                delay: autoplayDelay,
                disableOnInteraction: false,
              }}
              effect={"cards"}
              grabCursor={true}
              loop={true}
              slidesPerView={"auto"}
              rewind={true}
              cardsEffect={{
                slideShadows: slideShadows,
              }}
              modules={[EffectCards, Autoplay, Pagination, Navigation]}>
              {images.map((image, index) => (
                <SwiperSlide
                  key={index}
                  onClick={() => navigate(`/product/${index}`)} // <-- yeh kaam karega
                >
                  <div className="size-full rounded-3xl">
                    <img
                      src={image.src}
                      className="size-full rounded-xl object-cover"
                      alt={image.alt}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  )
}
