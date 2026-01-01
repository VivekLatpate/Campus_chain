import { NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const res = await axios.post(
      "https://api.pinata.cloud/pinning/pinJSONToIPFS",
      {
        pinataMetadata: {
          name: `${data.event}-certificate-${Date.now()}`,
        },
        pinataContent: data,
      },
      {
        headers: {
          pinata_api_key: process.env.PINATA_API_KEY!,
          pinata_secret_api_key: process.env.PINATA_SECRET_API_KEY!,
        },
      }
    );

    return NextResponse.json({
      metadataURI: `ipfs://${res.data.IpfsHash}`,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Pinata upload failed" },
      { status: 500 }
    );
  }
}
