import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='pt-0  pb-10 flex items-start gap-10 h-auto px-18'>
      <LeftContent />
      <RightContent users={props.users} />


    </div>
  )
}

export default Page1Content