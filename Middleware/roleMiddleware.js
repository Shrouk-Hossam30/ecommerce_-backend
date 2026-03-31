module.exports = (role)=>{
// هنا بنعمل middleware يستقبل نوع الصلاحية المطلوبة

return (req,res,next)=>{
if(req.user.role !== role){
return res.status(403).json({message:"Forbidden"});
}

next();

};

};