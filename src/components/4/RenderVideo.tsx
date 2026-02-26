import { useRef, type ReactNode } from "react"

export default function VideoComponent(): ReactNode{
    const videoRef = useRef<HTMLVideoElement>(null);

    function handlePlay(){

        videoRef.current?.play(); // video brower api onPlay(), we can access directly
    }

    function handlePause(){
        videoRef.current?.pause(); //video brower api onPause(), we can access directly
    }

    return (<div>                   
        <video ref={videoRef} src="https://www.w3schools.com/html/movie.mp4" autoPlay> </video>
        <button onClick={handlePlay}>Play</button>
        <button onClick={handlePause}>Pause</button>
    </div>)
}