
let stepLength=5;
export default function Progressbar (stepPosition:number){
    return (100*stepPosition)/stepLength; 
}