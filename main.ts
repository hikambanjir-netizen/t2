import{globSync as g,readFileSync as r,writeFileSync as w}from'fs'
let f=g('/input/*')[0],a=(r(f)+'').split`
`
a.pop()
a=a.map(x=>[x.split`\t`[1].replace(/\d+/g,m=>`${BigInt(m)}`.padStart(99,0)),x]).sort(([p],[q])=>(p>q)-(p<q)).map(p=>p[1])
w('/output/'+f.slice(7,-2)+'out',a.join`
`+`
`)
