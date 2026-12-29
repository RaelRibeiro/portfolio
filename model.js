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
const messages=[{role:'system',content:m.en?'Answer the question in one short English sentence using only the supplied context.':'Responda à pergunta em português com uma única frase sobre Filipe. Use somente o contexto.'},{role:'user',content:m.en?'Filipe built a mobile app with React Native.':'Contexto: Filipe criou um aplicativo com React Native. Pergunta: Mobile?'},{role:'assistant',content:m.en?'Filipe built a mobile app with React Native.':'Filipe desenvolveu um aplicativo com React Native.'},{role:'user',content:(m.en?'Context: ':'Contexto: ')+m.facts+(m.en?' Question: ':' Pergunta: ')+m.question}]
let result=await bot(messages,{max_new_tokens:60,do_sample:false,return_full_text:false})
const t=result[0].generated_text
postMessage({text:(typeof t==='string'?t:t.at(-1).content).trim().split('\n')[0]})
}catch{postMessage({failed:true})}
}