export function TansuMark({ size = 24, stroke = "#2B2420" }) {
  const s = { fill: "none", stroke, strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <svg width={size} height={size} viewBox="0 15 90 55">
      <path d="M45 20c-6 0-11 5-11 11h6c0-2.8 2.2-5 5-5s5 2.2 5 5c0 2.5-1.5 3.8-3.8 5L15 51c-5 2.5-9 6-9 11v4h78v-4c0-5-4-8.5-9-11L46 36c-2.3-1.2-3.8-2.5-3.8-5" {...s} />
    </svg>
  );
}

// Line-drawn garment silhouettes, distinguished by BOTH category and cut.
export function GarmentIcon({cat,cut,stroke="#615746",size=84}){
 const s={fill:stroke,fillOpacity:.24,stroke,strokeWidth:1.15,strokeLinejoin:"round",strokeLinecap:"round"};
 const line={fill:"none",stroke,strokeWidth:.7,strokeLinejoin:"round",strokeLinecap:"round",opacity:.75};
 return <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
 {cat==="top"&&(cut==="tee"?<><path {...s} d="M14 7 9 8 3 14 8 20 12 17 12 35 28 35 28 17 32 20 37 14 31 8 26 7Q20 14 14 7Z"/><path {...line} d="M14 7Q20 17 26 7M12 32h16M5 15l4 4m26-4-4 4"/></>:cut==="button"?<><path {...s} d="M14 5 10 8 4 12 2 28 8 30 12 17 12 36 28 36 28 17 32 30 38 28 36 12 30 8 26 5 20 8Z"/><path {...line} d="m14 5 6 3-5 7-4-7m15-3-6 3 5 7 4-7M20 8v28m2-17h4v5h-4M4 25l5 2m22 0 5-2"/>{[17,22,27,32].map(y=><circle key={y} cx="20" cy={y} r=".55" fill={stroke}/>)}</>:<><path {...s} d="M14 6 9 8 4 12 1 29 8 31 12 18 12 36 28 36 28 18 32 31 39 29 36 12 31 8 26 6Q20 11 14 6Z"/><path {...line} d="M14 6q6 10 12 0M12 32h16M2 26l7 2m22 0 7-2M14 33v3m3-3v3m3-3v3m3-3v3m3-3v3"/></>)}
 {cat==="bottom"&&(cut==="skirt"?<><path {...s} d="M13 5h14l7 30H6Z"/><path {...line} d="M12 9h16m-13 0-3 26m8-26v26m5-26 3 26"/></>:<><path {...s} d={cut==="shorts"?"M11 5H29L31 26H22L20 17 18 26H9Z":"M11 4H29L32 36H23L20 15 17 36H8Z"}/><path {...line} d="M11 8h18M20 8v7m-7-5q1 5-3 7m17-7q-1 5 3 7M13 5v3m14-3v3"/>{cut==="cargo"&&<><rect {...line} x="10" y="20" width="5" height="7"/><rect {...line} x="25" y="20" width="5" height="7"/></>}</>)}
 {cat==="shoe"&&(cut==="boot"?<><path {...s} d="M8 7h14v14l7 2q8 2 8 8v3H4V24l4-5Z"/><path {...line} d="M4 31h33M10 11h10m-10 4h10m-10 4h10m-10 4h10"/></>:cut==="heel"?<><path {...s} d="M4 25q7-3 12-13l8 7 5 3q9 1 9 7H17l-6-3-2 8H5Z"/><path {...line} d="m16 13 7 10 6 1"/></>:cut==="sandal"?<><path {...s} d="M3 28q4-6 13-9l10-3 9 7q4 3 3 7H3Z"/><path {...line} d="m9 23 5 7m2-10 5 10m2-12 5 12M3 28h34"/></>:<><path {...s} d="M3 27Q6 23 11 21L17 12Q22 12 25 18L28 21Q37 22 38 28L37 32H3Z"/><path {...line} d="M3 28h35M12 21l8 3m-6-6 8 3m-6-6 8 3M6 26q4 0 5-5"/>{cut==="loafer"&&<path {...line} d="m16 17 10 5-4 2-10-4Z"/>}</>)}
 {cat==="outer"&&<><path {...s} d="M14 5 8 8 3 12 2 31 8 32 12 17 12 37 28 37 28 17 32 32 38 31 37 12 32 8 26 5 20 9Z"/><path {...line} d="m14 5 6 4-3 13-5-12 2-2m12-3-6 4 3 13 5-12-2-2M20 22v15m-6-12h4m4 0h4M3 28l5 1m24 0 5-1"/><circle cx="20" cy="26" r=".7" fill={stroke}/><circle cx="20" cy="31" r=".7" fill={stroke}/></>}
 </svg>
}
