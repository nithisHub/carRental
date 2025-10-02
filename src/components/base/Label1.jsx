import React from 'react'

export default function Label1({label,className=''}) {
    const base='p-2 font-bold bg-primary text-white text-md rounded-lg';
    const classes=`${base} ${className}`
  return (
    <>
    <div className={classes}>{label}</div>
    </>
  )
}
