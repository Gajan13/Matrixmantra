import connectMongo from "../../../utils/connectMongo";
import PostModel from '../../../models/postModel';

export async function GET(req) {
    const query = req.nextUrl.searchParams.get('q');
    
    try {
        await connectMongo();
        let postData;
        const sortOptions = { created_at: -1 }; 

        if (query) {
            postData = await PostModel.find({
                categories: { $regex: new RegExp(query, 'i') }
            }).sort(sortOptions);
            
        } else {
            postData = await PostModel.find({})
                .sort(sortOptions);
        }
        const cleanedPostData = postData.map(post => post.toObject({ virtuals: true }));

        return Response.json(cleanedPostData); 
        
    } catch (error) {
        console.error("Error fetching posts:", error);
        
        return Response.json({ message: error.message }, { status: 500 });
    }
}