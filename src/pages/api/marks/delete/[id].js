import { MongoClient, ObjectId } from "mongodb";

export default async function handler(req , res){
   if(req.method == 'DELETE'){
     // الاتصال بقاعدة البيانات
          const client = await MongoClient.connect("mongodb+srv://raofayounis:RR750RR175@cluster0.nidu3nl.mongodb.net/");
          const db = client.db("MarksDB");  
          const marksCollection = db.collection("marks");
    
          // إدخال البيانات من body
          const DeletedResult = await marksCollection.deleteOne({_id:new ObjectId(req.query.id)});
          const isDeleted = DeletedResult.deletedCount > 0;

            res.status(isDeleted ? 200 : 400).json({
              status: isDeleted ,
              massage: isDeleted ? "Deleted Successfully" : "Deleted Falied",
            });
        
          // إغلاق الاتصال بعد الانتهاء
          await client.close();
    
          // إرسال الرد
          res.status(200).json({
            status: true,
            result: DeletedResult
          });
    }else{
         res.status(405).json({ //method not allowed
        data: false,
        result: "method not allowed"
      });
    }
}