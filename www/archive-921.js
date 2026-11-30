import {key,normalize,cleanProfile,validateBackup} from './storage-921.js';
import {SAVE_SCHEMA,NARRATIVE_GRAPH,checkSaveVersions} from './save-schema-921.js';

const DB='pathfinder-archive-v1', STORE='snapshots', SLOT='current', MARK='pathfinder-archive-migrated-v1';
let db, revision=0, tail=Promise.resolve(), failure=null, pending=0, observer=()=>{};

function publish(){observer({pending,failure,revision})}
export function watchArchive(fn){observer=fn;publish()}

function connect(){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open(DB,1);
  let abandoned=false;
  request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(STORE))request.result.createObjectStore(STORE)};
  request.onerror=()=>reject(request.error);
  request.onblocked=()=>{abandoned=true;reject(Error('Zamknij pozostałe okna Pathfinder i spróbuj ponownie.'))};
  request.onsuccess=()=>{
   const connection=request.result;
   if(abandoned){connection.close();return}
   connection.onversionchange=()=>connection.close();
   resolve(connection);
  };
 });
}

function transaction(connection){
 try{return connection.transaction(STORE,'readwrite',{durability:'strict'})}
 catch{return connection.transaction(STORE,'readwrite')}
}

function updateCurrent(connection, update){
 return new Promise((resolve,reject)=>{
  const tx=transaction(connection), store=tx.objectStore(STORE), request=store.get(SLOT);
  let result, problem;
  tx.oncomplete=()=>resolve(result);
  tx.onabort=()=>reject(problem||tx.error||Error('Zapis przerwany.'));
  request.onsuccess=()=>{
   try{result=update(store,request.result)}
   catch(error){problem=error;tx.abort()}
  };
 });
}

function currentRecord(data,rev){
 return {schema:SAVE_SCHEMA,graphVersion:NARRATIVE_GRAPH,revision:rev,data};
}

function readRecord(value){
 if(!value || (value.schema!==1 && value.schema!==SAVE_SCHEMA) || !Number.isSafeInteger(value.revision) || value.revision<1)
  throw Error('Nieprawidłowy lub nieobsługiwany zapis archiwum.');
 const {schema,graph}=checkSaveVersions(value.data);
 if(value.schema!==schema || ((schema===SAVE_SCHEMA || Object.hasOwn(value,'graphVersion')) && value.graphVersion!==graph))
  throw Error('Niezgodne wersje zapisu archiwum.');
 return {schema,graph};
}

function markArchive(){try{localStorage.setItem(MARK,'1')}catch{}}

export async function openArchive(){
 db=await connect();
 try{
  const result=await updateCurrent(db,(store,value)=>{
   if(value!==undefined){
    const {schema,graph}=readRecord(value);
    const data=schema===1?readLegacyData(structuredClone(value.data)):validateBackup(structuredClone(value.data));
    if(schema===SAVE_SCHEMA && graph===NARRATIVE_GRAPH)return {data,revision:value.revision};
    const next=value.revision+1;
    if(!Number.isSafeInteger(next))throw Error('Nie można zwiększyć rewizji archiwum.');
    store.add(value,(schema===SAVE_SCHEMA?'before-graph-'+NARRATIVE_GRAPH:'before-schema-'+SAVE_SCHEMA)+':'+value.revision);
    store.put(currentRecord(data,next),SLOT);
    return {data,revision:next};
   }
   const raw=localStorage.getItem(key);
   if(localStorage.getItem(MARK))throw Error('Brak zapisu IndexedDB po wcześniejszej migracji. Nie przywracam automatycznie starej wersji.');
   const data=raw===null?normalize({quests:[],log:[],profile:cleanProfile()},{fresh:true}):readLegacyData(JSON.parse(raw));
   if(raw===null)data.origins.creatorPending=true;
   store.put(currentRecord(data,1),SLOT);
   return {data,revision:1};
  });
  revision=result.revision;
  markArchive();
  return result.data;
 }catch(error){
  db.close();
  throw error;
 }
}

function readLegacyData(source){
 checkSaveVersions(source);
 // Missing fields may come from a known old format; malformed collections are not recoverable defaults.
 for(const field of ['log','reports','consequences']){
  if(Object.hasOwn(source,field)&&!Array.isArray(source[field]))throw Error('Nieprawidłowa kolekcja zapisu: '+field);
 }
 for(const report of source.reports??[]){
  if(!report||typeof report.id!=='string'||typeof report.story!=='string'||!Number.isFinite(report.time))
   throw Error('Nieprawidłowy raport w archiwum.');
 }
 for(const row of source.consequences??[]){
  if(!row||typeof row.id!=='string'||typeof row.name!=='string'||!Number.isFinite(row.time))
   throw Error('Nieprawidłowe zdarzenie w archiwum.');
 }
 return validateBackup(normalize(source));
}

// Explicit recovery only: never overwrite an existing database with a backup via this path.
export async function recoverMissingArchive(data){
 const connection=await connect();
 try{
  await updateCurrent(connection,(store,value)=>{
   if(value!==undefined)throw Error('Archiwum istnieje. Nie nadpisano go.');
   store.put(currentRecord(validateBackup(structuredClone(data)),1),SLOT);
  });
  markArchive();
 }finally{connection.close()}
}

async function write(snapshot){
 const next=revision+1;
 if(!Number.isSafeInteger(next))throw Error('Nie można zwiększyć rewizji archiwum.');
 await updateCurrent(db,(store,value)=>{
  if(value?.revision!==revision||value?.schema!==SAVE_SCHEMA||value.graphVersion!==NARRATIVE_GRAPH){
   const error=Error('Zapis zmienił się w innym oknie. Zamknij to okno po wyeksportowaniu potrzebnej kopii.');
   error.conflict=true;
   throw error;
  }
  readRecord(value);
  validateBackup(value.data);
  const {schema,graph}=checkSaveVersions(snapshot);
  if(schema!==SAVE_SCHEMA || graph!==NARRATIVE_GRAPH)throw Error('Zapis aplikacji wymaga migracji.');
  store.put(currentRecord(snapshot,next),SLOT);
 });
 revision=next;
}

export function queueArchive(data){let snapshot=structuredClone(data);pending++;publish();let task=tail.then(async()=>{if(failure?.conflict)throw failure;await write(snapshot)});tail=task.then(()=>{failure=null},e=>{failure=e}).finally(()=>{pending--;publish()});return task}
export async function flushArchive(){await tail;if(failure)throw failure}
