import React from 'react'

const Button = ({title}) => {
  return (
    <div>{title ? title : "No Title"}</div>

  )
}

export default Button