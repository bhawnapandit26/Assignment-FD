import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
// import required modules
import { Navigation, Pagination } from 'swiper/modules';
import { Link } from 'react-router-dom';

function CategoryCard(item) {

  console.log(item)

  return (
        <div className='flex gap-5 flex-wrap justify-start'>
          <Swiper
            slidesPerView={'auto'}
            spaceBetween={20}
            // pagination={{
            // clickable: true,
            // }}
            navigation={true}
            modules={[Navigation]}
            className="mySwiper"
          >
            {
              item.value.map((values)=>{
                return(
                  <SwiperSlide>
                    <Link to={`/item/${values.itemname.trim().split(" ").join("-")}`}>
                    <div className='shadow-md hover:shadow-lg shadow-gray-100/10 rounded-2xl pb-3 cursor-pointer mb-4 mx-1'>
                    <img src={values.image} className='w-full h-48 object-cover rounded-t-2xl'/>
                    <div className='text-white text-center px-2 pt-2 font-semibold'>{values.itemname}</div>
                  </div>
                  </Link>
                  </SwiperSlide>
                )
              })
            }
          </Swiper>
        </div>
  )
}

export default CategoryCard