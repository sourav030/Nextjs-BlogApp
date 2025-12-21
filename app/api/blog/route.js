import { ConnectDb } from "@/lib/config/db";
import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import BlogModel from "@/lib/models/BlogModel";

export const runtime = "nodejs";

const LoadDb = async () => {
  try {
    await ConnectDb();
  } catch (err) {
    console.log("DB connection error", err);
  }
};

LoadDb();

export async function GET() {
  const blogs=await BlogModel.find({});
  return NextResponse.json({blogs});
}



export async function DELETE(request) {
    await LoadDb();

    try {
        
        const data = await request.json(); 
        const blogId = data.id; 

        if (!blogId) {
            return NextResponse.json({ msg: "ID missing in body" }, { status: 400 });
        }

        const result = await BlogModel.findByIdAndDelete(blogId);

        if (!result) {
            return NextResponse.json({ msg: "Blog not found" }, { status: 404 });
        }

        return NextResponse.json({ msg: "Blog Deleted from Body ID" });

    } catch (err) {
        console.log("Error:", err);
        return NextResponse.json({ msg: "Server Error" }, { status: 500 });
    }
}

// Api EndPoint For Uploading Blogs
// export async function POST(request) {
//   try {
//     await ConnectDb();
//     const formData = await request.formData();
//     const image = formData.get("image");

//     if (!image) {
//       return NextResponse.json(
//         { error: "No image provided" },
//         { status: 400 }
//       );
//     }

//     const timestamp = Date.now();
//     const buffer = Buffer.from(await image.arrayBuffer());
//     const fileName = `${timestamp}_${image.name}`;

//     await writeFile(`./public/${fileName}`, buffer);
    
//     const blogData = {
//       title: formData.get("title"),
//       description: formData.get("description"),
//       category: formData.get("category"),
//       author: formData.get("author"),
//       image: `/${fileName}`,
//       authorImg: formData.get("authorImg"),
//     };
//     console.log(blogData)
//     await BlogModel.create(blogData);

//     return NextResponse.json({ success: true, msg: "Blog added" });

//   } catch (err) {
//     console.error(err);
//     return NextResponse.json(
//       { success: false, msg: "Server error" },
//       { status: 500 }
//     );
//   }
// }



export async function POST(request) {
  try {
    await ConnectDb();
    const formData = await request.formData();

    
    const imageUrl = formData.get("image");

    if (!imageUrl) {
      return NextResponse.json(
        { success: false, msg: "No image URL provided" },
        { status: 400 }
      );
    }

    const blogData = {
      title: formData.get("title"),
      description: formData.get("description"),
      category: formData.get("category"),
      author: formData.get("author"),
      image: imageUrl, 
      authorImg: formData.get("authorImg"),
    };

    console.log("Saving Blog Data:", blogData);
    
   
    await BlogModel.create(blogData);

    return NextResponse.json({ success: true, msg: "Blog added successfully" });

  } catch (err) {
    console.error("Database Error:", err);
    return NextResponse.json(
      { success: false, msg: "Server error" },
      { status: 500 }
    );
  }
}
