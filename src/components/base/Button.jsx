import React from 'react'

export default function Button({label,className='',onClick}) {
    const base='px-6 py-4 rounded-xl cursor-pointer';
    const classes=`${base} ${className}`;
  return (
    <div>
      <button className={classes} onClick={onClick}>{label}</button>
    </div>
  )
}
