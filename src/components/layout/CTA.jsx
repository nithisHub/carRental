
export default function CTA({label,className=''}) {
    const base='px-6 py-4 rounded-4xl border-2 text-xl font-semibold cursor-pointer';
    const classes=`${base} ${className}`;
  return (
    <>
    <button className={classes}>{label}</button>
    </>
  )
}
