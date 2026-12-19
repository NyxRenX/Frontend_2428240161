const jwt=require('jsonwebtoken');
function auth(req,res,next){const h=req.headers.authorization||'';const token=h.startsWith('Bearer ')?h.slice(7):'';if(!token)return res.status(401).json({status:401,message:'Token JWT wajib dikirim'});try{req.user=jwt.verify(token,process.env.JWT_SECRET);next()}catch{return res.status(401).json({status:401,message:'Token tidak valid atau kedaluwarsa'})}}
function adminOnly(req,res,next){if(req.user?.role!=='admin')return res.status(403).json({status:403,message:'Aksi ini khusus admin'});next()}
module.exports={auth,adminOnly};
