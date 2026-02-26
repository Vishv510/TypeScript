import { useState } from "react";
const imgURL:string[] = [
    "https://image.cnbcfm.com/api/v1/image/107196242-1676618025305-W_Kent_Williamson_.jpg?v=1676635561&w=1920&h=1080",
    "https://img.freepik.com/premium-photo/photo-evening-nature-landscape-with-river-lake-view-beautiful-trees_763111-93158.jpg?w=2000",
    "https://img.freepik.com/premium-photo/photo-evening-nature-landscape-with-river-lake-view-beautiful-trees_763111-93160.jpg?w=2000",
    "https://img.freepik.com/premium-photo/sunset-forest-river-beautiful-summer-landscape-with-forest-river_753333-5880.jpg?w=996",
    "https://images.pexels.com/photos/9765160/pexels-photo-9765160.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://cdn.abcotvs.com/dip/images/12825095_021723-cc-natgeo-photo-contest-grand-prize-tn-img.jpeg?w=1600",
    "https://images.pexels.com/photos/775070/pexels-photo-775070.jpeg?auto=compress&cs=tinysrgb&dpr=3&h=750&w=1260"      
]


export default function ImageFetch() : React.ReactNode{
    const [ind, setInd] = useState<number>(0);

    function prev():void{
        if(ind - 1 < 0){
            setInd(6);
            return;
        }
        setInd(index => index - 1);
    }

    function nxt():void{
        if(ind +1 > 6){
            setInd(0);
            return ;
        }
        setInd(index => index + 1);
    }

    return (<div>
        <img src={imgURL[ind]} alt={`imgage index of ${ind}`} width="200px" height="200px" />
        <p>Change Image {ind}</p>
        <button onClick={prev}>Previous</button>
        <button onClick={nxt}>Next</button>
    </div>)
}