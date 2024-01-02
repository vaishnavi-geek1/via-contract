interface PropType{
    fillColor:string;
    width?:string;
    height?:string
}
export default function ViaLogo({fillColor,width,height}:PropType) {
    return (
        <svg width={width} height={height} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Via Logo (1) 1" clipPath="url(#clip0_79_225)">
<circle id="Ellipse 1" cx="60" cy="60" r="57.235" fill="white"/>
<path id="Vector" d="M110.883 60C110.883 88.1051 88.1051 110.883 60 110.883C31.8949 110.883 9.11656 88.1051 9.11656 60C9.11656 31.8949 31.8949 9.11656 60 9.11656C88.1051 9.11656 110.883 31.8949 110.883 60ZM120 60C120 26.8678 93.1322 0 60 0C26.8678 0 0 26.8678 0 60C0 93.1322 26.8678 120 60 120C93.1322 120 120 93.1322 120 60Z" fill={fillColor}/>
<path id="Vector_2" d="M28.6781 44.2023H16.9308L41.3111 83.0128L65.6784 44.2023H53.931L41.3111 64.3239L28.6781 44.2023Z" fill={fillColor}/>
<path id="Vector_3" d="M88.2483 83.0128H99.9956L75.6283 44.2023L51.248 83.0128H62.9954L75.6283 62.9043L88.2483 83.0128Z" fill={fillColor}/>
<path id="Vector_4" d="M75.6805 38.4329C79.0015 38.4329 81.6974 35.7369 81.6974 32.4159C81.6974 29.0949 79.0015 26.3989 75.6805 26.3989C72.3594 26.3989 69.6636 29.0949 69.6636 32.4159C69.6636 35.7369 72.3594 38.4329 75.6805 38.4329Z" fill={fillColor}/>
</g>
<defs>
<clipPath id="clip0_79_225">
<rect width="120" height="120" fill="white"/>
</clipPath>
</defs>
</svg>


    )
}