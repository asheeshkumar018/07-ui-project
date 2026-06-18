import React from 'react'

const RightCardContent = (props) => {
  return (
    <div>
      

      <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between'>
                  <h2 className='h-10 w-10 rounded-full flex justify-center items-center bg-white text-xl fond-bold'>
                    {props.id+1}
                  </h2>
                  <div>
                      <p className='text=xl leading-normal text-white mb-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis modi maiores natus voluptatem at officiis.</p>
                            <div className='flex justify-between mt-10'>
                              <button className='bg-blue-600 text-white font-medium px-10 py-2 rounded-full'>{props.tag}</button>
                              <button className='bg-blue-600 text-white font-medium  px-3 py-2 rounded-full '>
                                <i className="ri-arrow-right-line"></i></button>
                            </div>
                  </div>

      </div>


    </div>
  )
}

export default RightCardContent