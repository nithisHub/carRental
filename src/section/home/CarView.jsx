import Label2 from "../../components/base/Label2";


export default function CarView() {
    const views=[
        {label:'Front View',labelColor:'bg-red-800',borderColor:'border-red-800',img:"./images/carA.jpg",dec:['No dents','Original paint','Alloy 18"']},
        {label:'Back View',labelColor:'bg-yellow-400',borderColor:'border-yellow-400',img:"./images/carB.jpg",dec:['Parking sensors','Clean tail lamps']},
        {label:'Left Side',labelColor:'bg-yellow-900',borderColor:'border-yellow-900',img:"./images/carC.jpg",dec:['Scratch-free','panel gaps OK']},
        {label:'Right Side',labelColor:'bg-purple-600',borderColor:'border-purple-600',img:"./images/carD.jpg",dec:['Tyres 7mm','Mirror intact']}
    ];
  return (
    <>
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 w-full pt-16 px-4">
        {views.map(view=>
        <div key={view.label} className={`flex flex-col justify-center items-center shadow-xs shadow-gray-400  rounded-2xl border-t-4  ${view.borderColor}`}>
        <div className="w-full aspect-square relative"><img src={view.img} className="h-full w-full object-cover  rounded-t-2xl"/>
        <Label2 label={view.label} className={`bg-primary text-sm my-4 absolute top-0 right-4 ${view.labelColor}`}/>
        </div>
        <div className="h-24 grid grid-cols-2 justify-center items-center text-center">
           {view.dec.map((data,i)=>
           <Label2 key={i} label={data} className="bg-gray-600 text-xs m-1 "/>
           )}
        </div>
        </div>
        )}
    </div>
    </>
  )
}
