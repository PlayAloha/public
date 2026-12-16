import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.mjs';
const payload = { event:'store_click', target:'ios', placement:'hero', source:'instagram', medium:'social', campaign:'party', content:'video-impostor-01', referrer:'instagram', consent:true };
const send = (data=payload, overrides={}, envOverrides={}) => {
  const points=[];
  const request=new Request('https://playaloha.app/api/events', {method:'POST',headers:{origin:'https://playaloha.app','content-type':'application/json','user-agent':'iPhone'},body:JSON.stringify(data),...overrides});
  const env={ANALYTICS:{writeDataPoint(point){points.push(point);}},...envOverrides};
  return worker.fetch(request,env).then(response=>({response,points}));
};
test('registra somente categorias aprovadas sem IP nem identificadores pessoais', async()=>{
  const {response,points}=await send();
  assert.equal(response.status,204);
  assert.deepEqual(points,[{indexes:['store_click'],blobs:['store_click','ios','hero','instagram','social','party','instagram','ios','unknown','video-impostor-01'],doubles:[1]}]);
});
test('recusa coleta sem consentimento e dados arbitrários',async()=>{
  for(const data of [{...payload,consent:false},{...payload,email:'private@example.com'},{...payload,campaign:'joao@email.com'},{...payload,campaign:'Nome Livre'},{...payload,content:'x'.repeat(41)},{...payload,source:'linkedin'},null,[],{}]) {
    const {response,points}=await send(data);assert.equal(response.status,400);assert.equal(points.length,0);
  }
});
test('recusa eventos de outra origem',async()=>{
  const {response,points}=await send(payload,{headers:{origin:'https://other.example','content-type':'application/json'}});
  assert.equal(response.status,403);assert.equal(points.length,0);
});
test('respeita GPC e DNT mesmo se o cliente enviar consentimento',async()=>{
  for(const signal of ['sec-gpc','dnt']) {
    const {response,points}=await send(payload,{headers:{origin:'https://playaloha.app','content-type':'application/json',[signal]:'1'}});
    assert.equal(response.status,204);assert.equal(points.length,0);
  }
});
test('limita o corpo, inclusive quando não há content-length',async()=>{
  const {response,points}=await send(payload,{body:'x'.repeat(2048)});
  assert.equal(response.status,413);assert.equal(points.length,0);
});
test('rejeita JSON inválido, método e tipo de conteúdo',async()=>{
  assert.equal((await send(payload,{body:'{'})).response.status,400);
  assert.equal((await send(payload,{method:'GET',body:undefined})).response.status,405);
  assert.equal((await send(payload,{headers:{origin:'https://playaloha.app','content-type':'text/plain'}})).response.status,415);
});
test('ausência ou falha do binding não confirma gravação',async()=>{
  assert.equal((await send(payload,{}, {ANALYTICS:undefined})).response.status,503);
  assert.equal((await send(payload,{}, {ANALYTICS:{writeDataPoint(){throw Error('unavailable');}}})).response.status,503);
});
test('ignora bots conhecidos',async()=>{
  const {response,points}=await send(payload,{headers:{origin:'https://playaloha.app','content-type':'application/json','user-agent':'ExampleBot'}});
  assert.equal(response.status,204);assert.equal(points.length,0);
});
test('rotas desconhecidas de API não caem em HTML',async()=>{
  assert.equal((await worker.fetch(new Request('https://playaloha.app/api/unknown'),{})).status,404);
});
test('entrega documentos pelo binding de assets',async()=>{
  const result=await worker.fetch(new Request('https://playaloha.app/privacidade/'),{ASSETS:{fetch:()=>new Response('documento')}});
  assert.equal(await result.text(),'documento');
});
