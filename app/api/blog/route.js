import { ConnectDb } from "@/lib/config/db";
import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import BlogModel from "@/lib/models/BlogModel";

export const runtime = "nodejs"; // IMPORTANT

const LoadDb = async () => {
  try {
    await ConnectDb();
  } catch (err) {
    console.log("DB connection error", err);
  }
};

LoadDb();

export async function GET() {
  return NextResponse.json({ msg: "Api is working" });
}

export async function POST(request) {
  try {
    await ConnectDb();
    const formData = await request.formData();
    const image = formData.get("image");

    if (!image) {
      return NextResponse.json(
        { error: "No image provided" },
        { status: 400 }
      );
    }

    const timestamp = Date.now();
    const buffer = Buffer.from(await image.arrayBuffer());
    const fileName = `${timestamp}_${image.name}`;

    await writeFile(`./public/${fileName}`, buffer);
    
    const blogData = {
      title: formData.get("title"),
      description: formData.get("description"),
      category: formData.get("category"),
      author: formData.get("author"),
      image: `/${fileName}`,
      authorImg: formData.get("authorImg"),
    };
    console.log(blogData)
    await BlogModel.create(blogData);

    return NextResponse.json({ success: true, msg: "Blog added" });

  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, msg: "Server error" },
      { status: 500 }
    );
  }
}
