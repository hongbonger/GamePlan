const API_SPORTS_KEY = "984c2b7a253ce66fa089f12b758240ba";
let cache=null,cacheTime=0;
module.exports=async function handler(req,res){
  res.setHeader("Access-Control-Allow-Origin","*");
  res.setHeader("Content-Type","application/json");
  if(cache&&(Date.now()-cacheTime)<30*60*1000)return res.status(200).json({...cache,cached:true});
  const result={assignments:{},fetchedAt:new Date().toISOString(),cached:false};
  cache=result;cacheTime=Date.now();
  return res.status(200).json(result);
};
