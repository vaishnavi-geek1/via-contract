interface PropType {
    width?: string;
    height?: string;
}
export default function LeftInfoSidebar({ width, height }: PropType) {
    return (
        <svg width={width} height={height} viewBox="0 0 20 62" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 5.00024C0 2.23882 2.23858 0.000244141 5 0.000244141H20V62.0002H5C2.23858 62.0002 0 59.7617 0 57.0002V5.00024Z" fill="#DDAF64"/>
        </svg>
    );
}
    