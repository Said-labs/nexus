window.NEXUS_VISUALS = {
  sort(values, algorithm="bubble") {
    const a=values.slice(), frames=[a.slice()]; let comparisons=0,swaps=0;
    if(algorithm==="selection"){
      for(let i=0;i<a.length-1;i++){let m=i;for(let j=i+1;j<a.length;j++){comparisons++;if(a[j]<a[m])m=j}if(m!==i){[a[i],a[m]]=[a[m],a[i]];swaps++;frames.push(a.slice())}}
    } else {
      for(let i=0;i<a.length-1;i++){let changed=false;for(let j=0;j<a.length-i-1;j++){comparisons++;if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];swaps++;changed=true;frames.push(a.slice())}}if(!changed)break}
    }
    return {frames,comparisons,swaps};
  },
  binarySearch(values,target){let a=values.slice().sort((x,y)=>x-y),lo=0,hi=a.length-1,steps=[];while(lo<=hi){let mid=Math.floor((lo+hi)/2);steps.push({a:a.slice(),lo,hi,mid,value:a[mid]});if(a[mid]===target)return {found:true,index:mid,steps};if(a[mid]<target)lo=mid+1;else hi=mid-1}return {found:false,index:-1,steps};},
  truthTable(gate){const rows=[];for(let a=0;a<=1;a++)for(let b=0;b<=1;b++){let y=gate==="AND"?a&b:gate==="OR"?a|b:gate==="XOR"?a^b:gate==="NAND"?1-(a&b):gate==="NOR"?1-(a|b):1-(a^b);rows.push({a,b,y})}return rows;},
  multiply(A,B){if(!A.length||!B.length||A[0].length!==B.length)throw Error("Jumlah kolom A harus sama dengan jumlah baris B.");return A.map(row=>B[0].map((_,j)=>row.reduce((s,v,k)=>s+v*B[k][j],0)));},
  determinant(M){if(!M.length||M.some(r=>r.length!==M.length))throw Error("Matriks harus persegi.");let a=M.map(r=>r.slice()),det=1;for(let i=0;i<a.length;i++){let p=i;for(let r=i+1;r<a.length;r++)if(Math.abs(a[r][i])>Math.abs(a[p][i]))p=r;if(Math.abs(a[p][i])<1e-10)return 0;if(p!==i){[a[p],a[i]]=[a[i],a[p]];det*=-1}let pivot=a[i][i];det*=pivot;for(let r=i+1;r<a.length;r++){let f=a[r][i]/pivot;for(let c=i+1;c<a.length;c++)a[r][c]-=f*a[i][c]}}return det;},
  toBase(n,base){if(!Number.isInteger(n)||n<0)throw Error("Masukkan bilangan bulat non-negatif.");return n.toString(base).toUpperCase();},
  evaluateBoolean(gate,a,b){return this.truthTable(gate).find(r=>r.a===a&&r.b===b).y;}
};