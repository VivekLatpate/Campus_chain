import { NextResponse } from "next/server";
import axios from "axios";
import FormData from "form-data";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const photo = formData.get("photo") as File;
    const name = formData.get("name");
    const rollNo = formData.get("rollNo");
    const department = formData.get("department");
    const college = formData.get("college");

    if (!photo || !name || !rollNo || !department || !college) {
      return NextResponse.json(
        { error: "Missing fields" },
        { status: 400 }
      );
    }

    /* ---------- 1️⃣ Upload PHOTO ---------- */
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

    /* ---------- 2️⃣ Create METADATA ---------- */
    const metadata = {
      name,
      rollNo,
      department,
      college,
      photo: `ipfs://${photoCID}`,
      issuedBy: "Campus Admin",
      issuedAt: new Date().toISOString(),
    };

    /* ---------- 3️⃣ Upload METADATA (with name) ---------- */
    const metaRes = await axios.post(
      "https://api.pinata.cloud/pinning/pinJSONToIPFS",
      {
        pinataMetadata: {
          name: `${name}_${rollNo}_StudentID`,
        },
        pinataContent: metadata,
      },
      {
        headers: {
          pinata_api_key: process.env.PINATA_API_KEY!,
          pinata_secret_api_key: process.env.PINATA_SECRET_API_KEY!,
        },
      }
    );

    return NextResponse.json({
      metadataURI: `ipfs://${metaRes.data.IpfsHash}`,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}
