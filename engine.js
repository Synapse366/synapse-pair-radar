function nums(s,n){const a=s.trim().split(/[,\n]/);if((n&&a.length!==n)||a.some(x=>!x.trim()||!Number.isFinite(+x)||+x<0))throw Error('Check the number of values and use nonnegative numbers');return a.map(Number)}

function round(x){if(!Number.isFinite(x))throw Error('Numbers outside supported range');return +x.toFixed(8)}

function run(q,data){
 if(!q.trim()) throw Error('Enter a mint or symbol')
 return data.filter(p=>p.chainId==='solana').sort((a,b)=>(b.liquidity?.usd||0)-(a.liquidity?.usd||0)).map(p=>[p.baseToken.symbol,p.pairAddress,p.liquidity?.usd??'Unknown',p.volume?.h24??'Unknown'])
}
if(typeof module!=="undefined")module.exports=run;
