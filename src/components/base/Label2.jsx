
export default function Label2({label,className=''}) {
    const base='px-4 py-2 rounded-3xl text-white font-bold flex justify-center items-center';
    const classes=`${base} ${className}`;
  return (
   <>
   <div className={classes}>{label}</div>
   </>
  )
}
