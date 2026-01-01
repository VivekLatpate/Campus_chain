import { NextResponse } from "next/server";
import axios from "axios";
import FormData from "form-data";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const photo = formData.get("photo") as File;

    if (!photo) {
      return NextResponse.json(
        { error: "No photo provided" },
        { status: 400 }
      );
    }

    // Upload photo to IPFS
    const photoBuffer = Buffer.from(await photo.arrayBuffer());
    const photoForm = new FormData();
    photoForm.append("file", photoBuffer, photo.name);

    const photoRes = await axios.post(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      photoForm,
      {
        headers: {
          ...photoForm.getHeaders(),
          pinata_api_key: process.env.PINATA_API_KEY!,
          pinata_secret_api_key: process.env.PINATA_SECRET_API_KEY!,
        },
      }
    );

    const photoCID = photoRes.data.IpfsHash;

    return NextResponse.json({
      photoURI: `ipfs://${photoCID}`,
    });
  } catch (err) {
    console.error("Certificate photo upload error:", err);
    return NextResponse.json(
      { error: "Failed to upload certificate photo" },
      { status: 500 }
    );
  }
}

