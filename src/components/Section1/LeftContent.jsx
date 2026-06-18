import React from 'react'

import Arrow from './Arrow'
import HeroText from './HeroText'

const LeftContent = () => {
  return (
    <div className=' pt-2 pb-2 h-[68vh] flex flex-col justify-between w-1/3'>
    <HeroText />
      <div className='mt-24'>
        <Arrow />
      </div>

    </div>
  )
}

export default LeftContent