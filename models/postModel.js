import { Schema, model, models } from "mongoose";

const postSchema = new Schema({
    title: String,
    description: String,
    image: String,
    categories: [String],
    created_at:String
}, { toJSON: { virtuals: true} });


postSchema.virtual('short_description').get(function() {
    const description = this.description;
    
    const plainTextDescription = description.replace(/<[^>]*>/g, '');
    let shortDesc;
    const maxLength = 100; 
    if (plainTextDescription.length > maxLength) {
        let short = plainTextDescription.substring(0, maxLength);
        let lastSpace = short.lastIndexOf(' ');
        
        shortDesc = (lastSpace !== -1) ? short.substring(0, lastSpace) : short;
    } else {
        shortDesc = plainTextDescription;
    }

    return shortDesc.trim() + '...'; 
});

postSchema.virtual('created_at_formatted').get(function() {
    return changeDateFormat(this.created_at)
});

function changeDateFormat(date_str) {
    const date = new Date(date_str);
    const months = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
    ];

    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

const PostModel = models.Post || model("Post", postSchema);

export default PostModel;