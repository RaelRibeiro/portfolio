import {pipeline,env} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2/dist/transformers.min.js'
env.allowLocalModels=false
env.backends.onnx.wasm.numThreads=1
let bot
onmessage=async({data:m})=>{
try{
if(!bot){
 bot=await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{dtype:'q8',device:'wasm',progress_callback:p=>{if(p.status==='progress'&&p.file.endsWith('.onnx'))postMessage({progress:Math.round(p.progress)})}})
 postMessage({ready:true});return
}
const facts=m.facts.split(/(?<=[.!?])\s+|\n/).filter(x=>x.length>12).slice(0,9)
const messages=[{role:'system',content:'Choose the passage that best answers the query. Return only its index (1 to 9).'}, {role:'user',content:facts.map((s,i)=>(i+1)+'. '+s).join('\n')+'\nQuery: '+m.question+'\nIndex:'}]
const result=await bot(messages,{max_new_tokens:5,do_sample:false,return_full_text:false})
const t=result[0].generated_text
const n=Number((typeof t==='string'?t:t.at(-1).content).match(/[1-9]/)?.[0])
postMessage({text:facts[n-1]||facts[0]||m.facts,selected:!!facts[n-1]})
}catch{postMessage({failed:true})}
}