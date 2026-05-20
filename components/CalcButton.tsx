export default function CalcButton({label, bgClass, onClick}:  {label: string, bgClass: string,onClick: (label: string) => void}) {
    return (
        <>
            <button className={`${bgClass || "bg-blue-950"} p-5 text-xl rounded-xl calc-button`}
                onClick={() => onClick(label)}>{label}</button>
        </>
    )
}   