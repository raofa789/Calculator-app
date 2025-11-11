import { MongoClient } from "mongodb";

export default async function handler(req , res){
//   ال GET لطلب البيانات
    if(req.method == 'GET'){
        let client = await MongoClient.connect("mongodb+srv://raofayounis:RR750RR175@cluster0.nidu3nl.mongodb.net/");
        let db = client.db("MarksDB");
        let marksCollection = db.collection("marks");

        // بدنا نجيب البيانات من الكوليكشن 

        let data = await marksCollection.find().toArray();
        await client.close();
        res.status(200).json({
          status:true,
          data:data
        });
  }else{
      res.status(405).json({ //method not allowed
        data: false,
        result: "method not allowed"
      });
  }
}