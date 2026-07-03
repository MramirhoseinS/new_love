
import React from "react";

type Props = { size?: number };

const wrap = (children: React.ReactNode, size=24)=>(
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    {children}
  </svg>
);

export const SakuraPink=({size=24}:Props)=>wrap(<>
<circle cx="50" cy="50" r="8" fill="#FFD166"/>
{[0,72,144,216,288].map(a=><ellipse key={a} cx="50" cy="24" rx="12" ry="22" fill="#F9A8D4" transform={`rotate(${a} 50 50)`}/>)}
</>,size);

export const SakuraWhite=({size=24}:Props)=>wrap(<>
<circle cx="50" cy="50" r="8" fill="#FACC15"/>
{[0,72,144,216,288].map(a=><ellipse key={a} cx="50" cy="24" rx="12" ry="22" fill="#FFF7FB" stroke="#FBCFE8" transform={`rotate(${a} 50 50)`}/>)}
</>,size);

export const Daisy=({size=24}:Props)=>wrap(<>
<circle cx="50" cy="50" r="10" fill="#FBBF24"/>
{Array.from({length:12}).map((_,i)=><ellipse key={i} cx="50" cy="18" rx="6" ry="18" fill="white" transform={`rotate(${i*30} 50 50)`}/>)}
</>,size);

export const BlossomPurple=({size=24}:Props)=>wrap(<>
<circle cx="50" cy="50" r="9" fill="#FDE68A"/>
{[0,60,120,180,240,300].map(a=><ellipse key={a} cx="50" cy="22" rx="10" ry="21" fill="#C084FC" transform={`rotate(${a} 50 50)`}/>)}
</>,size);

export const Rose=({size=24}:Props)=>wrap(<>
<circle cx="50" cy="50" r="18" fill="#E11D48"/>
<path d="M50 32c8 0 14 6 14 12s-6 12-14 12-14-6-14-12 6-12 14-12z" fill="#FB7185"/>
<path d="M42 46c2-8 14-8 16 0-4-2-12-2-16 0z" fill="#F43F5E"/>
</>,size);

export const Tulip=({size=24}:Props)=>wrap(<>
<path d="M35 25 50 50 65 25v35H35z" fill="#FB7185"/>
<rect x="48" y="50" width="4" height="25" fill="#22C55E"/>
</>,size);

export const Sunflower=({size=24}:Props)=>wrap(<>
<circle cx="50" cy="50" r="11" fill="#78350F"/>
{Array.from({length:16}).map((_,i)=><ellipse key={i} cx="50" cy="16" rx="5" ry="15" fill="#FACC15" transform={`rotate(${i*22.5} 50 50)`}/>)}
</>,size);

export const Hibiscus=({size=24}:Props)=>wrap(<>
<circle cx="50" cy="50" r="8" fill="#FDE68A"/>
{[0,72,144,216,288].map(a=><ellipse key={a} cx="50" cy="25" rx="14" ry="24" fill="#EC4899" transform={`rotate(${a} 50 50)`}/>)}
<rect x="49" y="20" width="2" height="24" fill="#F59E0B"/>
</>,size);

export const Cosmos=({size=24}:Props)=>wrap(<>
<circle cx="50" cy="50" r="7" fill="#FBBF24"/>
{[45,135,225,315].map(a=><ellipse key={a} cx="50" cy="24" rx="13" ry="24" fill="#FBCFE8" transform={`rotate(${a} 50 50)`}/>)}
</>,size);

export const PlumBlossom=({size=24}:Props)=>wrap(<>
<circle cx="50" cy="50" r="7" fill="#FDE68A"/>
{[0,72,144,216,288].map(a=><circle key={a} cx="50" cy="28" r="12" fill="#FDA4AF" transform={`rotate(${a} 50 50)`}/>)}
</>,size);

export const flowersAll=[
SakuraPink,SakuraWhite,Daisy,BlossomPurple,Rose,Tulip,Sunflower,Hibiscus,Cosmos,PlumBlossom
];
