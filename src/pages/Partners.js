// Import bootstrap react components
import { Container } from "react-bootstrap";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
// Import Framer-motion
import { motion } from "framer-motion";

// Partners component displays a carousel of partner logos.
function Partners() {
  return (
    // Start partners section with a fade-in animation
    <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
    className="partners">
      <Container className="d-flex align-items-center flex-nowrap overflow-hidden">
        {/* Swiper component for the partners carousel */}
        <Swiper
          className="mySwiper"
          loop={true} // Enable infinite loop
          grabCursor={true} // Change cursor to grab when hovering
          // Responsive breakpoints for slidesPerView
          breakpoints={{
            0: {
              slidesPerView: 2,
            },
            520: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            992: {
              slidesPerView: 5,
            },
            1198: {
              slidesPerView: 5,
            },
          }}
        >
          {/* Each SwiperSlide contains a partner logo */}
          <SwiperSlide>
            <img src={require("../images/partners/stellar.png")} alt="img" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={require("../images/partners/blockport.png")} alt="img" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={require("../images/partners/fantom.png")} alt="img" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={require("../images/partners/onfido.png")} alt="img" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={require("../images/partners/tr.png")} alt="img" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={require("../images/partners/qa.png")} alt="img" />
          </SwiperSlide>
        </Swiper>
      </Container>
    </motion.div>
    // End partners
  );
}

export default Partners;